using System.Threading.Channels;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using NPoco;
using Our.Umbraco.ErrorDashboard.Notifications;
using Our.Umbraco.ErrorDashboard.Persistence.Dtos;
using Umbraco.Cms.Core;
using Umbraco.Cms.Core.Events;
using Umbraco.Cms.Core.Services;
using Umbraco.Cms.Infrastructure.Scoping;

namespace Our.Umbraco.ErrorDashboard.Reporting;

/// <summary>
///     Drains <see cref="NelReportQueue" /> into the raw reports table in batches.
/// </summary>
/// <remarks>
///     Batching is the point. A busy site can produce a steady trickle of reports, and one round trip
///     per report would put the database in the request path of every broken asset on the site.
/// </remarks>
public sealed class NelReportWriterService : BackgroundService
{
    /// <summary>Rows per insert. Large enough to amortise the round trip, small enough to stay responsive.</summary>
    private const int BatchSize = 500;

    /// <summary>
    ///     Stored batches that may wait for <see cref="ErrorReportsReceivedNotification" /> handlers -
    ///     up to 50 000 reports. Beyond that the handlers have fallen hopelessly behind, and the oldest
    ///     notifications are dropped rather than the reports themselves.
    /// </summary>
    private const int PendingNotificationCapacity = 100;

    /// <summary>How long a partial batch waits for company before being written anyway.</summary>
    private static readonly TimeSpan FlushInterval = TimeSpan.FromSeconds(5);

    /// <summary>Backoff after a failed write, so a database outage does not become a hot loop.</summary>
    private static readonly TimeSpan ErrorBackoff = TimeSpan.FromSeconds(30);

    /// <summary>How long shutdown lets the handlers finish batches that were already stored.</summary>
    private static readonly TimeSpan NotificationShutdownGrace = TimeSpan.FromSeconds(5);

    private readonly IEventAggregator _eventAggregator;
    private readonly ILogger<NelReportWriterService> _logger;
    private readonly Channel<ErrorReport[]> _notifications;
    private readonly NelReportQueue _queue;
    private readonly IRuntimeState _runtimeState;
    private readonly IScopeProvider _scopeProvider;

    public NelReportWriterService(
        NelReportQueue queue,
        IScopeProvider scopeProvider,
        IRuntimeState runtimeState,
        IEventAggregator eventAggregator,
        ILogger<NelReportWriterService> logger)
    {
        _queue = queue;
        _scopeProvider = scopeProvider;
        _runtimeState = runtimeState;
        _eventAggregator = eventAggregator;
        _logger = logger;

        _notifications = Channel.CreateBounded<ErrorReport[]>(
            new BoundedChannelOptions(PendingNotificationCapacity)
            {
                FullMode = BoundedChannelFullMode.DropOldest,
                SingleReader = true,
                SingleWriter = true,
            },
            itemDropped: dropped => _logger.LogWarning(
                "{Notification} handlers are falling behind; {Count} stored report(s) were not published to them.",
                nameof(ErrorReportsReceivedNotification),
                dropped.Length));
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        // Handlers run on their own loop. Awaited inline, a slow one - a handler calling a remote API,
        // say - held up every write behind it, the queue filled, and the queue sheds the oldest reports
        // when it is full: one slow handler cost the dashboards their data.
        using var notificationsStopping = new CancellationTokenSource();
        Task notifier = Task.Run(() => NotifyAsync(notificationsStopping.Token), CancellationToken.None);

        List<NelReportDto> batch = new(BatchSize);

        try
        {
            await DrainAsync(batch, stoppingToken);
            FlushOnShutdown(batch);
        }
        finally
        {
            _notifications.Writer.TryComplete();

            if (await Task.WhenAny(notifier, Task.Delay(NotificationShutdownGrace, CancellationToken.None)) != notifier)
            {
                await notificationsStopping.CancelAsync();
            }

            await notifier;
        }
    }

    private async Task DrainAsync(List<NelReportDto> batch, CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                await FillBatchAsync(batch, stoppingToken);

                if (batch.Count == 0)
                {
                    continue;
                }

                // On the first boot after this package is installed, Umbraco runs package migrations in
                // a background service *after* Kestrel starts - so the collector is already accepting
                // POSTs while these tables do not exist yet. Holding the rows in the batch until the
                // runtime settles means those early reports are written rather than lost.
                if (_runtimeState.Level != RuntimeLevel.Run)
                {
                    await Task.Delay(FlushInterval, stoppingToken);
                    continue;
                }

                WriteAndPublish(batch);
            }
            catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
            {
                return;
            }
            catch (Exception ex)
            {
                // One bad batch must not kill the drain loop, or the queue silently stops emptying for
                // the rest of the process lifetime.
                _logger.LogError(ex, "Failed to persist {Count} network error report(s); discarding the batch.", batch.Count);
                batch.Clear();

                try
                {
                    await Task.Delay(ErrorBackoff, stoppingToken);
                }
                catch (OperationCanceledException)
                {
                    return;
                }
            }
        }
    }

    /// <summary>
    ///     Best effort on shutdown: the batch in hand <em>and</em> everything still queued behind it.
    /// </summary>
    /// <remarks>
    ///     Writing only the batch in hand dropped whatever was still in the queue - up to its full
    ///     10 000 reports - on every restart. The queue is bounded, so this is bounded too.
    /// </remarks>
    private void FlushOnShutdown(List<NelReportDto> batch)
    {
        if (_runtimeState.Level != RuntimeLevel.Run)
        {
            return;
        }

        while (true)
        {
            while (batch.Count < BatchSize && _queue.Reader.TryRead(out NelReportDto? next))
            {
                batch.Add(next);
            }

            if (batch.Count == 0)
            {
                return;
            }

            try
            {
                WriteAndPublish(batch);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Could not flush {Count} buffered report(s) during shutdown.", batch.Count);
                return;
            }
        }
    }

    /// <summary>
    ///     Waits for at least one row, then takes everything already queued up to the batch size. The
    ///     initial await is what keeps this from spinning while the site is idle.
    /// </summary>
    private async Task FillBatchAsync(List<NelReportDto> batch, CancellationToken stoppingToken)
    {
        if (batch.Count == 0)
        {
            using var flushTimeout = CancellationTokenSource.CreateLinkedTokenSource(stoppingToken);
            flushTimeout.CancelAfter(FlushInterval);

            try
            {
                NelReportDto first = await _queue.Reader.ReadAsync(flushTimeout.Token);
                batch.Add(first);
            }
            catch (OperationCanceledException) when (!stoppingToken.IsCancellationRequested)
            {
                // Idle tick, nothing arrived.
                return;
            }
        }

        while (batch.Count < BatchSize && _queue.Reader.TryRead(out NelReportDto? next))
        {
            batch.Add(next);
        }
    }

    /// <summary>Stores the batch, hands a copy to the notification loop, and empties it.</summary>
    private void WriteAndPublish(List<NelReportDto> batch)
    {
        using (IScope scope = _scopeProvider.CreateScope())
        {
            // InsertBatch rather than Umbraco's BulkInsertRecords: on SQL Server the latter goes through
            // SqlBulkCopy, whose schema reader refuses a FLOAT column carrying no explicit precision -
            // which is exactly what a `double` maps to. NPoco's multi-row INSERT has no such quirk,
            // behaves the same on every provider, and at this batch size the throughput difference is
            // noise.
            scope.Database.InsertBatch(batch, new BatchOptions { BatchSize = BatchSize });
            scope.Complete();
        }

        _logger.LogDebug("Persisted {Count} network error report(s).", batch.Count);

        // Copied and cleared only once stored, so handlers see exactly the rows the dashboards count
        // and a batch the database refused is published to no one.
        _notifications.Writer.TryWrite([.. batch.Select(ErrorReport.FromDto)]);
        batch.Clear();
    }

    private async Task NotifyAsync(CancellationToken cancellationToken)
    {
        try
        {
            await foreach (ErrorReport[] reports in _notifications.Reader.ReadAllAsync(cancellationToken))
            {
                await PublishAsync(reports, cancellationToken);
            }
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            _logger.LogWarning(
                "Stopped before {Notification} handlers had seen every stored report.",
                nameof(ErrorReportsReceivedNotification));
        }
    }

    /// <summary>
    ///     Tells any <see cref="ErrorReportsReceivedNotification" /> handlers about rows already stored.
    /// </summary>
    /// <remarks>
    ///     A throwing handler is third-party code, so it is logged and contained here: letting it out
    ///     would end the notification loop for the rest of the process lifetime.
    /// </remarks>
    private async Task PublishAsync(ErrorReport[] reports, CancellationToken cancellationToken)
    {
        try
        {
            await _eventAggregator.PublishAsync(new ErrorReportsReceivedNotification(reports), cancellationToken);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogError(
                ex,
                "A handler for {Notification} failed on {Count} report(s). The reports are stored; only the handler missed them.",
                nameof(ErrorReportsReceivedNotification),
                reports.Length);
        }
    }
}
