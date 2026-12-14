# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [17.2.0] - 2026-12-14

The Umbraco 17 LTS line, built from `v17/main`. It has the same translations and fix as 19.1.0.

### Added

- Danish, French, German, Italian, Norwegian (Bokmål), Polish, Spanish and Swedish translations. The
  alert email is translated too.

### Fixed

- The Dutch translation loads for a backoffice language of plain `nl`, not only `nl-NL`. Before, a
  user on `nl` saw the dashboards in English.

## [17.1.0] - 2026-12-11

The Umbraco 17 LTS line, built from `v17/main`. It has the same additions and fixes as 19.0.0.

### Added

- `ErrorReportsReceivedNotification`, published after each batch of reports is stored, so site code can forward reports to Grafana, a log pipeline or anywhere else. Handlers run on their own loop, so a slow one never holds up storage.
- `Our.Umbraco.ErrorDashboard.Automate`, a new companion package that adds an **Error spike detected** trigger to Umbraco Automate. An automation can now post to Slack, open a ticket or page somebody when an alert is raised, filtered by host or by a minimum error count.
- `ErrorAlertRaisedNotification`, published once per alert after it is recorded and emailed, whether or not anyone is subscribed to the email.
- A warning in the log when the reporting policy is skipped because a request looks like plain HTTP, which is what happens behind a TLS-terminating proxy without forwarded headers. The README now explains the proxy setup.

### Fixed

- A new install no longer alerts on its own normal error level. Days before the package started collecting were counted as zero errors, so `MinBaselineDays` never held.
- A culture-only wildcard domain (stored by Umbraco as `*` plus a node id) no longer becomes an accepted host such as `0.0.4.32`, which made the collector reject every report on a site whose other domains were path-only.
- The hourly job and *Recompute now* running at the same time no longer count the same reports twice or send the same alert twice.
- Aggregation catches up on a backlog instead of handling 20 000 reports an hour, and pruning no longer deletes reports that have not been counted yet.
- A report received slightly out of order can no longer be skipped by aggregation for good.
- Reports still queued in memory are stored on shutdown instead of being lost.
- Alert emails go to each subscriber separately instead of listing every subscriber in `To:`.
- "Last 24 hours" covers 24 hours, not up to 25.
- The Errors chart labels each day with its own date west of UTC, where it showed the day before.
- A slow response can no longer overwrite a newer one when changing the period, host, page or filters quickly.
- After a failed domain lookup, the collector retries Umbraco's domains within seconds instead of falling back to the request host for five minutes.

## [17.0.0] - 2026-09-26

The Umbraco 17 LTS line, built from the `v17/main` branch. Same features as 18.0.0, pinned to
`[17.7.0,18.0.0)`.

### Changed

- The backoffice API's OpenAPI document is generated with Swashbuckle, as Umbraco 17 does, and is
  served at `/umbraco/swagger/errordashboard/swagger.json`.

## [18.0.0] - 2026-09-26

Versioning now follows the Umbraco major: 18.x targets Umbraco 18, and a 17.x line on the
`v17/main` branch targets the Umbraco 17 LTS. No functional change from 1.0.0.

## [1.0.0] - 2026-09-19

First release. Targets Umbraco 18 deliberately, ahead of the v21 LTS, for teams happy to be early.

### Added

- Network Error Logging collector, with a public endpoint that is rate limited, size capped and host validated.
- Overview, Error Pages and Error Alerts dashboards in the Settings section.
- Anomaly alerting on median + median absolute deviation, with per-host cooldown and self-service email subscriptions.
- Works on SQL Server and SQLite; no provider-specific SQL.
- English and Dutch translations, including the alert email.
