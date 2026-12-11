using System.Globalization;
using System.Net;
using System.Text;
using System.Text.Json;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Our.Umbraco.ErrorDashboard.Configuration;
using Our.Umbraco.ErrorDashboard.Notifications;
using Our.Umbraco.ErrorDashboard.Persistence.Dtos;
using Our.Umbraco.ErrorDashboard.Resources;
using Our.Umbraco.ErrorDashboard.Services;
using Our.Umbraco.ErrorDashboard.ViewModels;
using Umbraco.Cms.Api.Common.ViewModels.Pagination;
using Umbraco.Cms.Core.Events;
using Umbraco.Cms.Core.Mail;
using Umbraco.Cms.Core.Models.Email;
using Umbraco.Cms.Infrastructure.Persistence.SqlSyntax;
using Umbraco.Cms.Infrastructure.Scoping;
using UmbConstants = Umbraco.Cms.Core.Constants;

namespace Our.Umbraco.ErrorDashboard.Alerting;

/// <inheritdoc />
public sealed class AlertService : IAlertService
{
    /// <summary>Worst paths named in the email. Enough to point at a cause, short enough to read.</summary>
    private const int TopPathsInEmail = 10;

    private readonly IEmailSender _emailSender;
    private readonly IEventAggregator _eventAggregator;
    private readonly ILogger<AlertService> _logger;
    private readonly IOptionsMonitor<ErrorDashboardOptions> _options;
    private readonly IScopeProvider _scopeProvider;
    private readonly IErrorStatsService _stats;
    private readonly ISubscriptionService _subscriptions;

    public AlertService(
        IErrorStatsService stats,
        ISubscriptionService subscriptions,
        IEmailSender emailSender,
        IScopeProvider scopeProvider,
        IEventAggregator eventAggregator,
        IOptionsMonitor<ErrorDashboardOptions> options,
        ILogger<AlertService> logger)
    {
        _stats = stats;
        _subscriptions = subscriptions;
        _emailSender = emailSender;
        _scopeProvider = scopeProvider;
        _eventAggregator = eventAggregator;
        _options = options;
        _logger = logger;
    }

    /// <inheritdoc />
    public async Task<bool> EvaluateAsync(CancellationToken cancellationToken = default)
    {
        ErrorDashboardOptions options = _options.CurrentValue;

        if (options.Alerts.Enabled is false)
        {
            return false;
        }

        IReadOnlyList<string> hosts = await _stats.GetHostsAsync(cancellationToken);
        if (hosts.Count == 0)
        {
            return false;
        }

        DateTime now = DateTime.UtcNow;
        bool raised = false;

        // Each host is judged on its own history. A quiet staging hostname and a busy public one share
        // these tables but have nothing to say about each other's normal.
        foreach (string host in hosts)
        {
            if (await EvaluateHostAsync(host, now, options, cancellationToken))
            {
                raised = true;
            }
        }

        return raised;
    }

    private async Task<bool> EvaluateHostAsync(
        string host,
        DateTime now,
        ErrorDashboardOptions options,
        CancellationToken cancellationToken)
    {
        // A rolling day, compared against whole past days.
        DateTime windowStart = ErrorStatsService.ObservationWindowStart(now);

        long observed = await _stats.GetWindowCountAsync(host, windowStart, now, cancellationToken);

        // The baseline is whole days ending at midnight, so it overlaps the first part of the rolling
        // window: a spike that began yesterday afternoon inflates one baseline day as well as the
        // observation. That is tolerable precisely because the test uses a median rather than a mean -
        // one contaminated day out of fourteen barely moves it, where an average would be dragged far
        // enough to hide the very spike it is meant to catch.
        IReadOnlyList<double> baseline = await _stats.GetDailyBaselineAsync(
            host, now.Date, options.Alerts.BaselineDays, cancellationToken);

        AnomalyResult result = AnomalyDetector.Evaluate(
            observed, baseline, ErrorStatsService.ToThresholds(options.Alerts));

        if (result.IsAnomalous is false)
        {
            _logger.LogDebug("No alert for {Host}: {Explanation}", host, result.ToLogString());
            return false;
        }

        IReadOnlyList<string> topPaths = await _stats.GetTopPathsAsync(
            host, windowStart, now, TopPathsInEmail, cancellationToken);

        AlertDto? alert = TryRecordAlert(host, windowStart, now, result, topPaths, options.Alerts.CooldownHours);
        if (alert is null)
        {
            _logger.LogInformation(
                "{Host} is still anomalous ({Explanation}) but an alert was already sent within the last {Hours}h.",
                host,
                result.ToLogString(),
                options.Alerts.CooldownHours);
            return false;
        }

        IReadOnlyList<SubscriberResponseModel> subscribers = await _subscriptions.GetSubscribersAsync(cancellationToken);

        int sent = await SendAsync(host, result, topPaths, subscribers, cancellationToken);

        if (sent > 0)
        {
            RecordRecipients(alert, sent);
            await _subscriptions.MarkNotifiedAsync(subscribers.Select(s => s.UserKey), now, cancellationToken);
        }

        await PublishAsync(ErrorAlert.FromDto(alert, topPaths), cancellationToken);

        return true;
    }

    /// <summary>
    ///     Tells any <see cref="ErrorAlertRaisedNotification" /> handlers - the Umbraco Automate trigger
    ///     among them - about the alert.
    /// </summary>
    /// <remarks>
    ///     A throwing handler is third-party code. Letting it out would fail the rest of this run: the
    ///     other hosts would go unjudged, and pruning would be skipped.
    /// </remarks>
    private async Task PublishAsync(ErrorAlert alert, CancellationToken cancellationToken)
    {
        try
        {
            await _eventAggregator.PublishAsync(new ErrorAlertRaisedNotification(alert), cancellationToken);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogError(
                ex,
                "A handler for {Notification} failed on the alert for {Host}. The alert is recorded and emailed; only the handler missed it.",
                nameof(ErrorAlertRaisedNotification),
                alert.Host);
        }
    }

    private async Task<int> SendAsync(
        string host,
        AnomalyResult result,
        IReadOnlyList<string> topPaths,
        IReadOnlyList<SubscriberResponseModel> subscribers,
        CancellationToken cancellationToken)
    {
        if (subscribers.Count == 0)
        {
            _logger.LogInformation("{Host} is anomalous but nobody is subscribed to alerts.", host);
            return 0;
        }

        // EmailSender swallows the send when no SMTP host and no pickup directory are configured, so
        // without this the alert would vanish with nothing but a debug line to show for it.
        if (_emailSender.CanSendRequiredEmail() is false)
        {
            _logger.LogWarning(
                "{Host} is anomalous and {Count} user(s) are subscribed, but Umbraco has no SMTP configuration "
                + "so no email can be sent. Configure Umbraco:CMS:Global:Smtp.",
                host,
                subscribers.Count);
            return 0;
        }

        // One message per subscriber. Sharing one message per language put every subscriber's address
        // in the To: line of everyone else's copy, which is not the package's to disclose. The text is
        // still built once per language: keyed on the resolved culture, not the raw string, so "nl" and
        // "nl-NL" - the same satellite assembly - share it.
        Dictionary<CultureInfo, (string Subject, string Body)> texts = [];
        var sent = 0;

        foreach (SubscriberResponseModel subscriber in subscribers)
        {
            CultureInfo culture = AlertEmailText.CultureFor(subscriber.Language);

            if (texts.TryGetValue(culture, out (string Subject, string Body) text) is false)
            {
                text = (
                    AlertEmailText.Get("Subject", culture, host, result.Observed.ToString("0", culture)),
                    BuildBody(host, result, topPaths, culture));
                texts[culture] = text;
            }

            var message = new EmailMessage(
                from: null,
                to: [subscriber.Email],
                cc: null,
                bcc: null,
                replyTo: null,
                subject: text.Subject,
                body: text.Body,
                isBodyHtml: true,
                attachments: null);

            try
            {
                // The overload with expires, spelled out: on Umbraco 17 the two-argument call binds to
                // an obsolete overload instead.
                await _emailSender.SendAsync(
                    message,
                    UmbConstants.Web.EmailTypes.Notification,
                    enableNotification: false,
                    expires: null);
            }
            catch (Exception ex)
            {
                // The alert is already in the dashboard history, which is the fallback channel. Nor
                // should one failed address cost everyone else their alert.
                _logger.LogError(ex, "Failed to send an error alert for {Host} to one subscriber.", host);
                continue;
            }

            sent++;
        }

        _logger.LogInformation("Sent an error alert for {Host} to {Count} subscriber(s).", host, sent);
        return sent;
    }

    /// <param name="culture">
    ///     The recipients' language. Every number is formatted against it too - a Dutch reader expects
    ///     4,7 where an English one expects 4.7, and getting that wrong in a number-heavy email makes
    ///     it read as broken rather than as translated.
    /// </param>
    private static string BuildBody(
        string host,
        AnomalyResult result,
        IReadOnlyList<string> topPaths,
        CultureInfo culture)
    {
        var body = new StringBuilder();

        body.Append(AlertEmailText.Get("Intro", culture, WebUtility.HtmlEncode(host)));

        body.Append("<ul>")
            .Append(AlertEmailText.Get("Last24Hours", culture, result.Observed.ToString("0", culture)))
            .Append(AlertEmailText.Get("Usual", culture, result.Median.ToString("0.##", culture)))
            .Append(AlertEmailText.Get(
                "Severity",
                culture,
                result.Score.ToString("0.#", culture),
                result.BaselineDays))
            .Append("</ul>");

        if (topPaths.Count > 0)
        {
            body.Append(AlertEmailText.Get("WorstUrls", culture)).Append("<ol>");
            foreach (string path in topPaths)
            {
                body.Append("<li>").Append(WebUtility.HtmlEncode(path)).Append("</li>");
            }

            body.Append("</ol>");
        }

        body.Append(AlertEmailText.Get("Outro", culture));

        // Nobody should read these numbers as a complete picture, and the email is the one place the
        // caveat cannot be designed into the layout.
        body.Append("<p style=\"color:#666;font-size:12px\">")
            .Append(AlertEmailText.Get("CoverageNote", culture))
            .Append("</p>");

        return body.ToString();
    }

    /// <summary>
    ///     Records the alert unless this host already had one within the cooldown - the check and the
    ///     insert in one locked transaction.
    /// </summary>
    /// <returns>The stored alert, or null when the host is still in its cooldown.</returns>
    /// <remarks>
    ///     The alert is recorded <em>before</em> any email goes out, which is what makes it a claim.
    ///     Checking the cooldown, sending, and recording afterwards let two overlapping runs - the hourly
    ///     job and "Recompute now" - both find no recent alert and both email everyone. Under the lock
    ///     the second run finds the first one's row. It is the lock aggregation already takes, since
    ///     Umbraco has none of this package's own.
    /// </remarks>
    private AlertDto? TryRecordAlert(
        string host,
        DateTime windowStart,
        DateTime now,
        AnomalyResult result,
        IReadOnlyList<string> topPaths,
        int cooldownHours)
    {
        using IScope scope = _scopeProvider.CreateScope();
        scope.EagerWriteLock(UmbConstants.Locks.KeyValues);

        ISqlSyntaxProvider syntax = scope.SqlContext.SqlSyntax;

        int recent = scope.Database.ExecuteScalar<int>(
            $"""
             SELECT COUNT(*) FROM {syntax.GetQuotedTableName(AlertDto.TableName_)}
             WHERE {syntax.GetQuotedColumnName("host")} = @0
               AND {syntax.GetQuotedColumnName("raisedUtc")} >= @1
             """,
            host,
            now.AddHours(-cooldownHours));

        if (recent > 0)
        {
            scope.Complete();
            return null;
        }

        var alert = new AlertDto
        {
            RaisedUtc = now,
            WindowStartUtc = windowStart,
            Host = host,
            Observed = (long)result.Observed,
            Median = result.Median,
            Scale = result.Scale,
            Score = result.Score,
            BaselineDays = result.BaselineDays,
            RecipientCount = 0,
            TopPathsJson = JsonSerializer.Serialize(topPaths),
        };

        scope.Database.Insert(alert);
        scope.Complete();

        return alert;
    }

    /// <summary>Fills in how many subscribers the recorded alert actually reached.</summary>
    private void RecordRecipients(AlertDto alert, int recipientCount)
    {
        using IScope scope = _scopeProvider.CreateScope();
        ISqlSyntaxProvider syntax = scope.SqlContext.SqlSyntax;

        scope.Database.Execute(
            $"""
             UPDATE {syntax.GetQuotedTableName(AlertDto.TableName_)}
             SET {syntax.GetQuotedColumnName("recipientCount")} = @0
             WHERE {syntax.GetQuotedColumnName("id")} = @1
             """,
            recipientCount,
            alert.Id);

        scope.Complete();
    }

    /// <inheritdoc />
    public Task<PagedViewModel<AlertResponseModel>> GetHistoryAsync(
        int skip,
        int take,
        CancellationToken cancellationToken = default)
    {
        using IScope scope = _scopeProvider.CreateScope(autoComplete: true);
        ISqlSyntaxProvider syntax = scope.SqlContext.SqlSyntax;
        string table = syntax.GetQuotedTableName(AlertDto.TableName_);

        int total = scope.Database.ExecuteScalar<int>($"SELECT COUNT(*) FROM {table}");
        if (total == 0)
        {
            return Task.FromResult(PagedViewModel<AlertResponseModel>.Empty());
        }

        // SkipTake so NPoco writes the provider's own paging keywords; the total above is already
        // counted by hand, so Page<T> would only add a second, redundant count query.
        List<AlertDto> rows = scope.Database.SkipTake<AlertDto>(
            skip,
            take,
            $"""
             SELECT * FROM {table}
             ORDER BY {syntax.GetQuotedColumnName("raisedUtc")} DESC
             """);

        return Task.FromResult(new PagedViewModel<AlertResponseModel>
        {
            Total = total,
            Items = rows.Select(row => new AlertResponseModel
            {
                Id = row.Id,
                RaisedUtc = row.RaisedUtc,
                WindowStartUtc = row.WindowStartUtc,
                Host = row.Host,
                Observed = row.Observed,
                Median = row.Median,
                Score = row.Score,
                RecipientCount = row.RecipientCount,
                TopPaths = DeserialiseTopPaths(row.TopPathsJson),
            }).ToArray(),
        });
    }

    private static IEnumerable<string> DeserialiseTopPaths(string? json)
    {
        if (string.IsNullOrWhiteSpace(json))
        {
            return [];
        }

        try
        {
            return JsonSerializer.Deserialize<string[]>(json) ?? [];
        }
        catch (JsonException)
        {
            // A history row with unreadable detail is still worth showing for its numbers.
            return [];
        }
    }
}
