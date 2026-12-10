using Our.Umbraco.ErrorDashboard.Alerting;
using Our.Umbraco.ErrorDashboard.Services;

namespace Our.Umbraco.ErrorDashboard.Tests;

/// <summary>
///     Covers which days make up the alert baseline, and the window it is compared with.
/// </summary>
/// <remarks>
///     The detector's <c>MinBaselineDays</c> gate is only as good as the baseline it is handed. Days
///     before the package was installed used to be zero-filled, so every baseline was the full length
///     from the first hour and the gate never held.
/// </remarks>
[TestClass]
public class BaselineTests
{
    private static readonly DateTime Today = new(2026, 12, 10, 0, 0, 0, DateTimeKind.Utc);

    private static readonly AnomalyThresholds Defaults = new(
        MinBaselineDays: 7,
        ScoreThreshold: 3.5,
        MinObserved: 10,
        MinRatio: 2.0);

    [TestMethod]
    public void NothingEverRecorded_IsAnEmptyBaseline()
    {
        IReadOnlyList<double> baseline = ErrorStatsService.BuildBaseline(new Dictionary<DateTime, long>(), Today, 14, null);

        Assert.IsEmpty(baseline);
    }

    [TestMethod]
    public void DaysBeforeCollectionBegan_AreNotCountedAsZeros()
    {
        // Installed yesterday afternoon: that day is partial, so there is no complete day yet.
        IReadOnlyList<double> baseline = ErrorStatsService.BuildBaseline(
            new Dictionary<DateTime, long> { [Today.AddDays(-1)] = 50 },
            Today,
            14,
            Today.AddDays(-1).AddHours(15));

        Assert.IsEmpty(baseline);
    }

    [TestMethod]
    public void NewInstall_WithItsOwnNormal_DoesNotAlertOnItsFirstDay()
    {
        // The case the zero-filling got wrong: fifty errors is this site's normal, and on its first
        // day it was judged against fourteen invented zeros.
        IReadOnlyList<double> baseline = ErrorStatsService.BuildBaseline(
            new Dictionary<DateTime, long> { [Today.AddDays(-1)] = 50 },
            Today,
            14,
            Today.AddDays(-1).AddHours(15));

        AnomalyResult result = AnomalyDetector.Evaluate(50, baseline, Defaults);

        Assert.IsFalse(result.IsAnomalous);
        Assert.AreEqual(AnomalyExplanation.InsufficientHistory, result.Explanation);
    }

    [TestMethod]
    public void QuietDaysSinceCollectionBegan_AreRealZeros()
    {
        // Collecting for ten complete days, with errors on only one of them. The other nine are genuine
        // zeros - the site was up and nothing broke - and must be in the baseline.
        IReadOnlyList<double> baseline = ErrorStatsService.BuildBaseline(
            new Dictionary<DateTime, long> { [Today.AddDays(-3)] = 4 },
            Today,
            14,
            Today.AddDays(-11).AddHours(9));

        CollectionAssert.AreEqual(new double[] { 0, 0, 0, 0, 0, 0, 0, 4, 0, 0 }, baseline.ToArray());
    }

    [TestMethod]
    public void LongHistory_IsCappedAtTheRequestedDays_OldestFirst()
    {
        Dictionary<DateTime, long> counts = [];
        for (var offset = 1; offset <= 30; offset++)
        {
            counts[Today.AddDays(-offset)] = offset;
        }

        IReadOnlyList<double> baseline = ErrorStatsService.BuildBaseline(counts, Today, 14, Today.AddDays(-90));

        Assert.HasCount(14, baseline);
        Assert.AreEqual(14, baseline[0]);
        Assert.AreEqual(1, baseline[^1]);
    }

    [TestMethod]
    [DataRow(10, 0)]
    [DataRow(10, 59)]
    [DataRow(0, 0)]
    [DataRow(23, 30)]
    public void ObservationWindow_IsTwentyFourHourlyBuckets_NeverMore(int hour, int minute)
    {
        DateTime now = Today.AddHours(hour).AddMinutes(minute);

        DateTime start = ErrorStatsService.ObservationWindowStart(now);

        // The current hour's bucket plus the 23 before it: never the bucket 24 hours back as well,
        // which made "the last 24 hours" up to 25 of them.
        Assert.AreEqual(Today.AddHours(hour - 23), start);
        Assert.IsLessThanOrEqualTo(TimeSpan.FromHours(24), now - start);
        Assert.IsGreaterThanOrEqualTo(TimeSpan.FromHours(23), now - start);
    }
}
