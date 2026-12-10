using Umbraco.Cms.Core.Notifications;

namespace Our.Umbraco.ErrorDashboard.Notifications;

/// <summary>
///     Published once per batch of network error reports, after the batch has been stored.
/// </summary>
/// <remarks>
///     The hook for sending reports somewhere else as well - a Grafana dashboard, a log pipeline, a
///     chat channel. Register a handler the usual Umbraco way:
///     <code>
///     builder.AddNotificationAsyncHandler&lt;ErrorReportsReceivedNotification, MyHandler&gt;();
///     </code>
///     <list type="bullet">
///         <item>
///             It carries a batch rather than one report, like Umbraco's own <c>ContentSavedNotification</c>:
///             reports are written up to 500 at a time, and most destinations accept batches too.
///         </item>
///         <item>
///             A report is published only once it is in the database, and never twice. A batch the
///             database refused is not published.
///         </item>
///         <item>
///             Handlers run in the background, never in a visitor's request, and storage does not wait
///             for them. Up to 100 stored batches queue up for a slow handler; beyond that the oldest are
///             skipped, with a warning in the log. On shutdown, handlers get five seconds to finish.
///         </item>
///         <item>
///             An exception from a handler is logged and otherwise ignored: the reports are already
///             stored, and the writer carries on.
///         </item>
///         <item>
///             There is no HTTP request and no DI scope. Umbraco resolves handlers from the root
///             provider, so take <c>IServiceScopeFactory</c> rather than a scoped service.
///         </item>
///     </list>
/// </remarks>
public sealed class ErrorReportsReceivedNotification : INotification
{
    public ErrorReportsReceivedNotification(IReadOnlyList<ErrorReport> reports) => Reports = reports;

    /// <summary>The batch, in the order the collector accepted it. Never empty.</summary>
    public IReadOnlyList<ErrorReport> Reports { get; }
}
