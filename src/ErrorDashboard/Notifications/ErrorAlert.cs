using Our.Umbraco.ErrorDashboard.Persistence.Dtos;

namespace Our.Umbraco.ErrorDashboard.Notifications;

/// <summary>
///     One alert the anomaly test raised for a host, as handed to
///     <see cref="ErrorAlertRaisedNotification" /> handlers.
/// </summary>
/// <remarks>
///     A read-only copy of the alert history row, the same row the Error Alerts dashboard lists. Like
///     <see cref="ErrorReport" />, it keeps handlers off the table layout.
/// </remarks>
public sealed record ErrorAlert
{
    /// <summary>
    ///     The alert's id in the history table. Unique per database, so it identifies the alert to
    ///     anything that must not act on it twice.
    /// </summary>
    public required int Id { get; init; }

    /// <summary>When the alert was raised.</summary>
    public required DateTime RaisedUtc { get; init; }

    /// <summary>Start of the 24-hour window that was judged. It ends at <see cref="RaisedUtc" />.</summary>
    public required DateTime WindowStartUtc { get; init; }

    /// <summary>The host whose error volume was abnormal. Each host is judged on its own history.</summary>
    public required string Host { get; init; }

    /// <summary>Errors in the window.</summary>
    public required long Observed { get; init; }

    /// <summary>The host's usual errors per day: the median of the baseline days.</summary>
    public required double Median { get; init; }

    /// <summary>
    ///     How far outside the usual spread <see cref="Observed" /> is - the modified z-score the
    ///     <c>ScoreThreshold</c> setting is compared with.
    /// </summary>
    public required double Score { get; init; }

    /// <summary>How many days of history the verdict was based on.</summary>
    public required int BaselineDays { get; init; }

    /// <summary>
    ///     The worst URLs in the window, worst first, each as <c>"/path - 404 (37)"</c>: the path, the
    ///     status code or error type, and the count. At most ten.
    /// </summary>
    public required IReadOnlyList<string> TopPaths { get; init; }

    internal static ErrorAlert FromDto(AlertDto dto, IReadOnlyList<string> topPaths) =>
        new()
        {
            Id = dto.Id,
            RaisedUtc = DateTime.SpecifyKind(dto.RaisedUtc, DateTimeKind.Utc),
            WindowStartUtc = DateTime.SpecifyKind(dto.WindowStartUtc, DateTimeKind.Utc),
            Host = dto.Host,
            Observed = dto.Observed,
            Median = dto.Median,
            Score = dto.Score,
            BaselineDays = dto.BaselineDays,
            TopPaths = [.. topPaths],
        };
}
