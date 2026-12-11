using System.Net;
using System.Text;
using Our.Umbraco.ErrorDashboard.Notifications;
using Umbraco.Automate.Core.Triggers;
using UmbConstants = Umbraco.Cms.Core.Constants;

namespace Our.Umbraco.ErrorDashboard.Automate.Triggers;

/// <summary>
///     Starts an automation when the Error Dashboard raises an alert: visitors on one host are hitting
///     far more errors than that host's own history says is normal.
/// </summary>
/// <remarks>
///     <para>
///         Driven by <see cref="ErrorAlertRaisedNotification" />, so it fires exactly when the alert
///         email does, once per alert, and inherits everything that decides it - the anomaly test, the
///         minimum history and the per-host cooldown. Automate finds it by its attribute; there is
///         nothing to register.
///     </para>
///     <para>
///         <c>Settings</c> is the section the workspace's service account needs, because that is where
///         the Error Dashboard lives: whoever can build on this trigger can already see the hosts and
///         URLs it carries.
///     </para>
///     <para>
///         It does not offer <em>Run now</em>. Its output describes a real alert, and a made-up one would
///         post a convincing false alarm to wherever the automation sends it.
///     </para>
/// </remarks>
[Trigger(
    AliasName,
    "Error spike detected",
    Description = "Fires when the Error Dashboard raises an alert: visitors on a host are hitting far more errors than usual.",
    Group = "Error Dashboard",
    Icon = "icon-alert",
    RequiredSections = [UmbConstants.Applications.Settings])]
public sealed class ErrorSpikeTrigger
    : NotificationTriggerBase<ErrorSpikeTriggerSettings, ErrorSpikeTriggerOutput, ErrorAlertRaisedNotification>
{
    /// <summary>The trigger's alias. Stored in every automation that uses it, so it never changes.</summary>
    public const string AliasName = "ourErrorDashboard.errorSpikeDetected";

    public ErrorSpikeTrigger(TriggerInfrastructure infrastructure)
        : base(infrastructure)
    {
    }

    public override IEnumerable<TriggerEvent> MapEvent(ErrorAlertRaisedNotification notification)
    {
        ErrorAlert alert = notification.Alert;

        yield return new TriggerEvent<ErrorSpikeTriggerOutput>
        {
            TriggerAlias = Alias,
            InitiatorType = TriggerInitiatorType.System,

            // The alert id alone would repeat if the database were ever recreated; with the time it
            // cannot, and a duplicate notification for the same alert still collapses to one run.
            IdempotencyKey = $"{Alias}:{alert.Id}:{alert.RaisedUtc.Ticks}",
            Output = ToOutput(alert),
        };
    }

    protected override bool CanHandle(ErrorSpikeTriggerOutput output, ErrorSpikeTriggerSettings? settings) =>
        Matches(output, settings);

    /// <summary>Applies the automation's filters. Empty filters let everything through.</summary>
    internal static bool Matches(ErrorSpikeTriggerOutput output, ErrorSpikeTriggerSettings? settings)
    {
        if (string.IsNullOrWhiteSpace(settings?.Host) is false
            && string.Equals(output.Host, settings.Host.Trim(), StringComparison.OrdinalIgnoreCase) is false)
        {
            return false;
        }

        return settings?.MinimumErrors is not { } minimum || output.ErrorsLast24Hours >= minimum;
    }

    internal static ErrorSpikeTriggerOutput ToOutput(ErrorAlert alert) =>
        new()
        {
            AlertId = alert.Id,
            Host = alert.Host,
            ErrorsLast24Hours = alert.Observed,
            UsualErrorsPerDay = alert.Median,
            Score = Math.Round(alert.Score, 1),
            BaselineDays = alert.BaselineDays,
            RaisedUtc = alert.RaisedUtc,
            WindowStartUtc = alert.WindowStartUtc,
            WorstUrls = [.. alert.TopPaths],
            WorstUrlsText = string.Join('\n', alert.TopPaths),
            WorstUrlsHtml = ToHtmlList(alert.TopPaths),
        };

    /// <summary>
    ///     Builds <see cref="ErrorSpikeTriggerOutput.WorstUrlsHtml" />. Paths come from visitors' browsers,
    ///     so each is HTML-encoded; and since Automate pastes the value into JSON settings unescaped, it
    ///     must hold nothing a JSON string cannot: no quote (encoded), no backslash, no control character.
    /// </summary>
    internal static string ToHtmlList(IReadOnlyList<string> paths)
    {
        if (paths.Count == 0)
        {
            return string.Empty;
        }

        var html = new StringBuilder("<ul>");
        foreach (string path in paths)
        {
            html.Append("<li>");
            foreach (char c in WebUtility.HtmlEncode(path))
            {
                if (c == '\\')
                {
                    html.Append("&#92;");
                }
                else if (char.IsControl(c) is false)
                {
                    html.Append(c);
                }
            }

            html.Append("</li>");
        }

        return html.Append("</ul>").ToString();
    }
}
