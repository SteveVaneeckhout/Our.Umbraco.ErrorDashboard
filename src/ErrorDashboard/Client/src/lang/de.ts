/**
 * Language Alias: de
 * Language Int Name: German
 * Language Local Name: Deutsch
 * Language Culture: de
 *
 * Typed as `Translation<ErrorDashboardLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { ErrorDashboardLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const de: Translation<ErrorDashboardLocalizations> = {
  errorDashboardShared: {
    coverageNote:
      "Gemeldet von den Browsern der Besucher über Network Error Logging, das nur Chromium-basierte " +
      "Browser unterstützen. Firefox, Safari und Datenverkehr, der nicht von Browsern stammt, sind " +
      "nicht erfasst, die tatsächlichen Zahlen liegen also höher.",
    aboutTheseNumbers: "Zu diesen Zahlen",

    period: "Zeitraum",
    lastDays: (days: number) => `Letzte ${days} Tage`,
    host: "Host",
    filterByHost: "Nach Host filtern",
    allHosts: "Alle Hosts",

    noDataForPeriod: "Keine Daten für diesen Zeitraum.",
    chartAriaLabel: "Fehler pro Tag im gewählten Zeitraum",
    chartTooltip: (day: string, count: number) =>
      count === 1 ? `${day}: 1 Fehler` : `${day}: ${count} Fehler`,
    chartPeak: (peak: string) => `Spitze ${peak}/Tag`,

    errorTypeDns: "DNS",
    errorTypeConnection: "Verbindung",
    errorTypeCertificate: "Zertifikat",
    errorTypeHttpError: "HTTP-Fehler",
    errorTypeHttpProtocol: "HTTP-Protokoll",
  },

  errorDashboardOverview: {
    label: "Fehler",
    headline: "Von Besuchern gemeldete Fehler",

    emailMeAboutSpikes: "Bei Fehlerspitzen per E-Mail benachrichtigen",
    subscribedNoEmailHeadline: "Angemeldet, aber E-Mail ist nicht konfiguriert",
    subscribedNoEmailMessage:
      "Umbraco hat keine SMTP-Konfiguration, daher können keine Warn-E-Mails zugestellt werden. " +
      "Legen Sie Umbraco:CMS:Global:Smtp fest (eine From-Adresse sowie entweder einen Host oder eine PickupDirectoryLocation).",
    alertsOnHeadline: "Warnungen an",
    alertsOnMessage: "Sie erhalten eine E-Mail, wenn die Fehlerrate dieser Website ungewöhnlich aussieht.",
    alertsOffHeadline: "Warnungen aus",
    alertsOffMessage: "Sie erhalten keine Fehlerwarnungen mehr.",

    statLast24Hours: "Letzte 24 Stunden",
    statErrorRate: "Geschätzte Fehlerrate",
    statErrorRateHint: (requests: string) => `von ~${requests} erfassten Anfragen`,
    statNotYetCounted: "Noch nicht gezählt",
    statNotYetCountedHint: "wird stündlich zusammengefasst",

    isThisUnusual: "Ist das ungewöhnlich?",
    noAssessment: "Keine Bewertung verfügbar.",
    aboveNormal: "Erhöht",
    normal: "Normal",
    howJudged: (baselineDays: number) =>
      `Bewertet anhand der ${baselineDays} Tage vor heute, mit dem Median und seiner absoluten ` +
      "Abweichung – so richtet sich die Schwelle danach, wie stark die Fehlerzahl dieser Website " +
      "normalerweise schwankt, statt nach einer festen Anzahl von Fehlern.",

    explanationInsufficientHistory: (days: string, required: string) =>
      `Erst ${days} Tage Verlauf; ${required} sind nötig, bevor etwas bewertet wird.`,
    explanationBelowFloor: (observed: string, floor: string) =>
      `${observed} Fehler liegen unter der Untergrenze von ${floor}.`,
    explanationBelowRatio: (observed: string, ratio: string, median: string) =>
      `${observed} ist weniger als das ${ratio}-Fache der üblichen ${median}.`,
    explanationWithinSpread: (score: string, threshold: string) =>
      `Wert ${score} liegt innerhalb der normalen Schwankung dieser Website (Schwelle ${threshold}).`,
    explanationAnomalous: (observed: string, median: string, score: string) =>
      `${observed} Fehler gegenüber üblichen ${median} – das ${score}-Fache der normalen Schwankung ` +
      "dieser Website.",

    whatIsFailing: "Was fehlschlägt",
    nothingReported: "In diesem Zeitraum wurde nichts gemeldet.",

    notYetAggregated: "Noch nicht zusammengefasst",
    updatedAgo: (when: string) => `Aktualisiert ${when}`,
  },

  errorDashboardPages: {
    label: "Fehlerseiten",
    headline: "URLs, auf denen Besucher Fehler erhalten",
    description: "Schlimmste zuerst",

    columnPath: "Pfad",
    columnProblem: "Problem",
    columnErrors: "Fehler",
    columnLastSeen: "Zuletzt gesehen",

    status: "Status",
    filterByStatus: "Nach Statuscode filtern",
    anyStatus: "Alle",
    totalUrls: (count: number) => (count === 1 ? "1 URL" : `${count} URLs`),
    empty: "Für diesen Zeitraum wurden keine Fehler gemeldet.",

    editTitle: (url: string) => `${url} bearbeiten`,
    showLinksAria: (path: string) => `Anzeigen, was auf ${path} verlinkt`,
    hideLinksAria: (path: string) => `Ausblenden, was auf ${path} verlinkt`,
    showLinksTitle: "Anzeigen, was hierher verlinkt",
    hideLinksTitle: "Ausblenden, was hierher verlinkt",

    unpublished: "Nicht veröffentlicht",
    unpublishedTitle: "Die Seite existiert, ist aber nicht veröffentlicht",

    linkingTo: (path: string) => `Links auf <span class="path">${path}</span>`,
    noReferrers: (days: number) => `Keine Referrer in den letzten ${days} Tagen erfasst.`,
    referrerWindowNote: (retentionDays: number, rangeDays: number) =>
      `Referrer stammen aus Rohmeldungen, die ${retentionDays} Tage aufbewahrt werden – kürzer als ` +
      `der Zeitraum von ${rangeDays} Tagen oben.`,
    referrerCount: (count: string) => `${count}x`,
    noReferrer: "Kein Referrer – ein direkter Aufruf, ein Lesezeichen oder durch eine Referrer-Policy entfernt",

    otherPaths: "(andere Pfade)",

    missingAssetsNote:
      "Fehlende Dateien – alte Bildpfade, ein Favicon, ein veraltetes Skript – machen hier meist den " +
      "Großteil aus, nicht Seiten. Sortieren Sie nach Pfad, um sie schnell zu finden.",
  },

  errorDashboardAlerts: {
    label: "Fehlerwarnungen",

    alertHistory: "Warnungsverlauf",
    recomputeNow: "Jetzt neu berechnen",
    recomputing: "Wird berechnet…",
    recomputedHeadline: "Neu berechnet",
    recomputedWithAlert: (aggregated: number, pruned: number) =>
      `${aggregated} Meldung(en) zusammengefasst, ${pruned} Zeile(n) bereinigt und eine Warnung ausgelöst.`,
    recomputedNoAlert: (aggregated: number, pruned: number) =>
      `${aggregated} Meldung(en) zusammengefasst und ${pruned} Zeile(n) bereinigt. Es wurde keine neue Warnung ausgelöst.`,

    noAlerts: "Es wurden keine Warnungen ausgelöst. Nichts sah ungewöhnlich aus.",
    alertBody: (observed: string, median: string, score: string) =>
      `<span class="count">${observed}</span> Fehler in 24 Std. gegenüber üblichen ` +
      `<span class="count">${median}</span> pro Tag ` +
      `(das <span class="count">${score}</span>-Fache der normalen Schwankung dieser Website).`,
    alertEmailed: (count: number) =>
      count === 1 ? "1 Abonnent benachrichtigt." : `${count} Abonnenten benachrichtigt.`,

    subscribers: "Abonnenten",
    noSubscribers: "Niemand ist angemeldet. Benutzer melden sich über den Schalter auf dem Tab Fehler an.",
    lastEmailed: "zuletzt benachrichtigt",
    neverEmailed: "nie benachrichtigt",

    settings: "Einstellungen",
    emailNotConfigured: "E-Mail ist nicht konfiguriert",
    emailNotConfiguredNote:
      "Umbraco hat keine SMTP-Einstellungen, daher würden Warnungen stillschweigend verworfen. Legen " +
      "Sie <code>Umbraco:CMS:Global:Smtp</code> mit einer <code>From</code>-Adresse und entweder " +
      "einem <code>Host</code> oder einer <code>PickupDirectoryLocation</code> fest.",

    settingAlerting: "Warnungen",
    settingCollectorPath: "Collector-Pfad",
    settingBaseline: "Vergleichszeitraum",
    settingTriggerScore: "Auslöseschwelle",
    settingMinimumErrors: "Mindestanzahl Fehler",
    settingMinimumMultiple: "Mindestfaktor",
    settingCooldown: "Sperrzeit",
    settingRawRetention: "Aufbewahrung der Rohdaten",
    settingRateLimit: "Rate-Limit des Collectors",
    settingAcceptedHosts: "Akzeptierte Hosts",
    settingSuccessSampling: "Stichprobe erfolgreicher Anfragen",

    on: "An",
    off: "Aus",
    baselineValue: (days: number, minimum: number) => `${days} Tage (min. ${minimum})`,
    minimumMultipleValue: (ratio: string) => `das ${ratio}-Fache des Üblichen`,
    cooldownValue: (hours: number) => `${hours} Stunden`,
    rawRetentionValue: (days: number) => `${days} Tage`,
    rateLimitValue: (perMinute: number) => `${perMinute} Payloads/Min. pro IP`,
    requestHostOnly: "Nur der Host der Anfrage",
    successSamplingValue: (percentage: string) => `${percentage} % der erfolgreichen Anfragen`,
    successSamplingOff: "Aus – keine Bezugsgröße für den Datenverkehr",

    thresholdNote:
      "Eine Warnung wird ausgelöst, wenn die letzten 24 Stunden alle oben genannten Schwellen " +
      "gleichzeitig überschreiten. Der Wert ist der Abstand zum Median der Vergleichstage, gemessen " +
      "in medianen absoluten Abweichungen, sodass eine Website mit von Natur aus schwankender " +
      "Fehlerzahl einen größeren Sprung braucht als eine ruhige.",
    noDomainsNote:
      "Es sind keine Umbraco-Domains konfiguriert, daher kann der Collector eine Meldung nur mit dem " +
      "<code>Host</code>-Header der Anfrage selbst vergleichen – den der Aufrufer liefert. " +
      "Konfigurieren Sie eine Domain in Umbraco oder tragen Sie Hostnamen unter " +
      "<code>ErrorDashboard:AllowedHosts</code> ein, um diese Lücke zu schließen.",
  },
};

export default de satisfies UmbLocalizationDictionary;
