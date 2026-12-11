using Umbraco.Cms.Core.Notifications;

namespace Our.Umbraco.ErrorDashboard.Notifications;

/// <summary>
///     Published when the anomaly test raises an alert for a host - the moment the alert email goes
///     out, and the same alert the Error Alerts dashboard lists.
/// </summary>
/// <remarks>
///     The hook for acting on an error spike some other way: posting to a chat channel, opening a
///     ticket, paging somebody. The <c>Our.Umbraco.ErrorDashboard.Automate</c> package turns it into an
///     Umbraco Automate trigger. Register a handler of your own the usual Umbraco way:
///     <code>
///     builder.AddNotificationAsyncHandler&lt;ErrorAlertRaisedNotification, MyHandler&gt;();
///     </code>
///     <list type="bullet">
///         <item>
///             It is published once per alert, after the alert is recorded and after the email has gone
///             to any subscribers. It is published whether or not anybody is subscribed, and whether or
///             not Umbraco can send email.
///         </item>
///         <item>
///             It is not published while a host is in its cooldown (<c>Alerts:CooldownHours</c>), since
///             no alert is raised then.
///         </item>
///         <item>
///             Handlers run on the hourly job, or on the request of whoever pressed
///             <em>Recompute now</em>. An exception from a handler is logged and otherwise ignored.
///         </item>
///         <item>
///             There is no DI scope. Take <c>IServiceScopeFactory</c> rather than a scoped service.
///         </item>
///     </list>
/// </remarks>
public sealed class ErrorAlertRaisedNotification : INotification
{
    public ErrorAlertRaisedNotification(ErrorAlert alert) => Alert = alert;

    /// <summary>The alert that was raised.</summary>
    public ErrorAlert Alert { get; }
}
