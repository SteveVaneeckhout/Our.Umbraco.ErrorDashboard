using Our.Umbraco.ErrorDashboard.Automate.Triggers;
using Our.Umbraco.ErrorDashboard.Notifications;

namespace Our.Umbraco.ErrorDashboard.Tests;

/// <summary>
///     Covers what the Umbraco Automate trigger hands to an automation, and which alerts its filters let
///     through.
/// </summary>
[TestClass]
public class ErrorSpikeTriggerTests
{
    private static readonly ErrorAlert Alert = new()
    {
        Id = 42,
        RaisedUtc = new DateTime(2026, 12, 10, 23, 14, 0, DateTimeKind.Utc),
        WindowStartUtc = new DateTime(2026, 12, 10, 0, 0, 0, DateTimeKind.Utc),
        Host = "www.example.com",
        Observed = 66,
        Median = 2.5,
        Score = 17.2345,
        BaselineDays = 14,
        TopPaths = ["/old-page - 404 (40)", "/broken.js - 404 (26)"],
    };

    [TestMethod]
    public void Output_CarriesTheAlert()
    {
        ErrorSpikeTriggerOutput output = ErrorSpikeTrigger.ToOutput(Alert);

        Assert.AreEqual(42, output.AlertId);
        Assert.AreEqual("www.example.com", output.Host);
        Assert.AreEqual(66, output.ErrorsLast24Hours);
        Assert.AreEqual(2.5, output.UsualErrorsPerDay);
        Assert.AreEqual(17.2, output.Score);
        Assert.AreEqual(14, output.BaselineDays);
        Assert.AreEqual(Alert.RaisedUtc, output.RaisedUtc);
        Assert.AreEqual(Alert.WindowStartUtc, output.WindowStartUtc);
        CollectionAssert.AreEqual(new[] { "/old-page - 404 (40)", "/broken.js - 404 (26)" }, output.WorstUrls);
        Assert.AreEqual("/old-page - 404 (40)\n/broken.js - 404 (26)", output.WorstUrlsText);
    }

    [TestMethod]
    public void NoSettings_LetEveryAlertThrough()
    {
        ErrorSpikeTriggerOutput output = ErrorSpikeTrigger.ToOutput(Alert);

        Assert.IsTrue(ErrorSpikeTrigger.Matches(output, null));
        Assert.IsTrue(ErrorSpikeTrigger.Matches(output, new ErrorSpikeTriggerSettings()));
        Assert.IsTrue(ErrorSpikeTrigger.Matches(output, new ErrorSpikeTriggerSettings { Host = "  " }));
    }

    [TestMethod]
    [DataRow("www.example.com", true)]
    [DataRow("WWW.Example.com", true)]
    [DataRow(" www.example.com ", true)]
    [DataRow("staging.example.com", false)]
    public void HostFilter_MatchesTheHostOnly(string host, bool expected)
    {
        ErrorSpikeTriggerOutput output = ErrorSpikeTrigger.ToOutput(Alert);

        Assert.AreEqual(expected, ErrorSpikeTrigger.Matches(output, new ErrorSpikeTriggerSettings { Host = host }));
    }

    [TestMethod]
    [DataRow(65, true)]
    [DataRow(66, true)]
    [DataRow(67, false)]
    public void MinimumErrors_IsInclusive(int minimum, bool expected)
    {
        ErrorSpikeTriggerOutput output = ErrorSpikeTrigger.ToOutput(Alert);

        Assert.AreEqual(expected, ErrorSpikeTrigger.Matches(output, new ErrorSpikeTriggerSettings { MinimumErrors = minimum }));
    }

    [TestMethod]
    public void BothFilters_MustHold()
    {
        ErrorSpikeTriggerOutput output = ErrorSpikeTrigger.ToOutput(Alert);

        Assert.IsFalse(ErrorSpikeTrigger.Matches(
            output,
            new ErrorSpikeTriggerSettings { Host = "www.example.com", MinimumErrors = 100 }));
    }
}
