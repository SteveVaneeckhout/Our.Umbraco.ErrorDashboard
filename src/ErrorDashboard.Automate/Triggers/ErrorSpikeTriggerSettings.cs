using Umbraco.Automate.Core.Settings;

namespace Our.Umbraco.ErrorDashboard.Automate.Triggers;

/// <summary>What the "Error spike detected" trigger lets an automation filter on.</summary>
/// <remarks>
///     Both filters narrow the Error Dashboard's own verdict; neither can make it fire more often. The
///     anomaly thresholds themselves stay in the <c>ErrorDashboard:Alerts</c> configuration, because the
///     dashboard and the alert email judge by them too.
/// </remarks>
public sealed class ErrorSpikeTriggerSettings
{
    [Field(
        Label = "Host",
        Description = "Only fire for this host, for example www.example.com. Leave empty to fire for every host.")]
    public string? Host { get; set; }

    [Field(
        Label = "Minimum errors",
        Description = "Only fire when at least this many errors were reported in the last 24 hours. "
            + "Leave empty to fire on every alert - for example to page somebody only for the worst spikes.")]
    public int? MinimumErrors { get; set; }
}
