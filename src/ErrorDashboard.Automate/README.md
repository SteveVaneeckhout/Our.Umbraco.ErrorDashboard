# Error Dashboard for Umbraco - Umbraco Automate trigger

Adds an **Error spike detected** trigger to [Umbraco Automate](https://docs.umbraco.com/umbraco-automate),
so an automation can post to Slack, open a ticket or page somebody when the
[Error Dashboard](https://www.nuget.org/packages/Our.Umbraco.ErrorDashboard) sees visitors hitting
far more errors than usual.

```bash
dotnet add package Our.Umbraco.ErrorDashboard.Automate
```

Its version always matches the Error Dashboard version it works with, and its major matches the
Umbraco major. On Umbraco 18 or 17, ask for that line explicitly. A plain install picks the newest
version, which targets Umbraco 19:

```bash
dotnet add package Our.Umbraco.ErrorDashboard.Automate --version "18.*"
dotnet add package Our.Umbraco.ErrorDashboard.Automate --version "17.*"
```

It needs `Our.Umbraco.ErrorDashboard` (installed with it) and `Umbraco.Automate`. Restart the site,
and the trigger appears in Automate's trigger picker under **Error Dashboard**. The workspace's
service account needs access to the **Settings** section, where the Error Dashboard lives.

## When it fires

Exactly when the Error Dashboard's alert email goes out: once per alert, when a host's errors in the
last 24 hours are abnormal against that host's own history. The thresholds, the minimum history and
the per-host cooldown are the Error Dashboard's own (`ErrorDashboard:Alerts` in `appsettings.json`).
It fires whether or not anyone is subscribed to the email, and whether or not Umbraco can send email.

The trigger can narrow that down further:

| Setting | |
| --- | --- |
| Host | Only fire for this host. Empty means every host. |
| Minimum errors | Only fire when the last 24 hours had at least this many errors. |

## What the next steps can use

| Binding | |
| --- | --- |
| `${ trigger.host }` | The host, e.g. `www.example.com` |
| `${ trigger.errorsLast24Hours }` | Errors reported in the last 24 hours |
| `${ trigger.usualErrorsPerDay }` | The host's usual errors per day |
| `${ trigger.score }` | How far outside the usual spread that is; 3.5 and up is a spike by default |
| `${ trigger.baselineDays }` | Days of history the verdict was based on |
| `${ trigger.worstUrlsText }` | The worst URLs, one per line, as `/path - 404 (37)` |
| `${ trigger.worstUrlsHtml }` | The same as an HTML list (`<ul><li>…</li></ul>`), for rich text or an HTML email |
| `${ trigger.worstUrls }` | The same, as a list |
| `${ trigger.raisedUtc }`, `${ trigger.windowStartUtc }` | When the alert was raised, and the start of the 24 hours judged |
| `${ trigger.alertId }` | The alert's id in the Error Alerts history |

A Slack message could read:

```
:rotating_light: ${ trigger.errorsLast24Hours } errors on ${ trigger.host } in the last 24 hours (usually ${ trigger.usualErrorsPerDay }).
${ trigger.worstUrlsText }
```

**Inside JSON, mind the line breaks.** Automate pastes a binding into a setting as it is, without
escaping it. `worstUrlsText` holds real line breaks, and a JSON string cannot. Inside a JSON setting,
such as **Create Content**'s properties or an HTTP request body, bound text like this makes the JSON
invalid. **Create Content** then ignores *every* property, and the only sign is a warning in the run's
log. Use `worstUrlsHtml` there, which is safe inside a JSON string. Or, if the URL list is a whole
value on its own, bind it as `${ trigger.worstUrlsText | json }` with no quotes around it.

A news item from **Create Content**, with a rich-text `articleBody`:

```json
{
    "publishDate": "${ trigger.raisedUtc }",
    "summary": "${ trigger.errorsLast24Hours } errors on ${ trigger.host }, usually ${ trigger.usualErrorsPerDay } a day",
    "articleBody": "<p>Score ${ trigger.score }. The worst URLs:</p>${ trigger.worstUrlsHtml }"
}
```

The trigger has no **Run now**: its output describes a real alert, and a made-up one would send a
convincing false alarm.

Not using Automate? The same moment is available to your own code as the
`ErrorAlertRaisedNotification` in the main package.
