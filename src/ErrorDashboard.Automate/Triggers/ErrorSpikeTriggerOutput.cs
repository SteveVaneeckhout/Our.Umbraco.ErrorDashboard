using Json.Schema.Generation;

namespace Our.Umbraco.ErrorDashboard.Automate.Triggers;

/// <summary>
///     What the "Error spike detected" trigger hands to the steps after it, as
///     <c>${ trigger.host }</c>, <c>${ trigger.errorsLast24Hours }</c> and so on.
/// </summary>
/// <remarks>
///     <see cref="DescriptionAttribute" /> is what Automate shows beside each value in the binding
///     picker. It comes from JsonSchema.Net.Generation, which Automate itself depends on and uses for its
///     own outputs, so it adds no dependency of ours.
/// </remarks>
public sealed class ErrorSpikeTriggerOutput
{
    /// <summary>The alert's id in the Error Alerts history.</summary>
    [Description("The alert's id in the Error Alerts history.")]
    public int AlertId { get; init; }

    /// <summary>The host whose error volume was abnormal.</summary>
    [Description("The host whose visitors are hitting the errors, for example www.example.com.")]
    public string Host { get; init; } = string.Empty;

    /// <summary>Errors reported in the last 24 hours.</summary>
    [Description("Errors reported in the last 24 hours.")]
    public long ErrorsLast24Hours { get; init; }

    /// <summary>The host's usual errors per day, over <see cref="BaselineDays" /> days.</summary>
    [Description("The host's usual errors per day.")]
    public double UsualErrorsPerDay { get; init; }

    /// <summary>How far outside the usual spread the last 24 hours were; 3.5 and up counts as a spike by default.</summary>
    [Description("How far outside the usual spread the last 24 hours were. 3.5 and up counts as a spike by default.")]
    public double Score { get; init; }

    /// <summary>How many days of history the verdict was based on.</summary>
    [Description("How many days of history the verdict was based on.")]
    public int BaselineDays { get; init; }

    /// <summary>When the alert was raised, in UTC.</summary>
    [Description("When the alert was raised, in UTC.")]
    public DateTime RaisedUtc { get; init; }

    /// <summary>Start of the 24 hours that were judged, in UTC.</summary>
    [Description("Start of the 24 hours that were judged, in UTC.")]
    public DateTime WindowStartUtc { get; init; }

    /// <summary>The worst URLs, worst first, each as <c>"/path - 404 (37)"</c>. At most ten.</summary>
    [Description("The worst URLs, worst first, each as \"/path - 404 (37)\". At most ten.")]
    public string[] WorstUrls { get; init; } = [];

    /// <summary>
    ///     <see cref="WorstUrls" /> one per line, ready to drop into a message body without a loop.
    /// </summary>
    /// <remarks>
    ///     The line breaks are real ones. Automate pastes a binding in as it is, so inside a JSON setting
    ///     - Create Content's properties, an HTTP request body - this breaks the JSON unless it is the whole
    ///     value and bound with <c>| json</c>. Use <see cref="WorstUrlsHtml" /> there instead.
    /// </remarks>
    [Description("The worst URLs, one per line, for a plain-text message. Inside JSON, use worstUrlsHtml or add | json.")]
    public string WorstUrlsText { get; init; } = string.Empty;

    /// <summary>
    ///     <see cref="WorstUrls" /> as an HTML list, <c>&lt;ul&gt;&lt;li&gt;/path - 404 (37)&lt;/li&gt;…&lt;/ul&gt;</c>, for a
    ///     rich-text property or an HTML email. Empty when there are no URLs.
    /// </summary>
    /// <remarks>
    ///     One line, HTML-encoded, and free of quotes, backslashes and control characters, so it can sit
    ///     inside a JSON string as it is - which is where Create Content's properties put it.
    /// </remarks>
    [Description("The worst URLs as an HTML list, for rich text or an HTML email. Safe inside a JSON string.")]
    public string WorstUrlsHtml { get; init; } = string.Empty;
}
