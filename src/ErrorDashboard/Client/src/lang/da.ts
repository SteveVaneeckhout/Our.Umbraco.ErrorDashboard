/**
 * Language Alias: da
 * Language Int Name: Danish
 * Language Local Name: Dansk
 * Language Culture: da
 *
 * Typed as `Translation<ErrorDashboardLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { ErrorDashboardLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const da: Translation<ErrorDashboardLocalizations> = {
  errorDashboardShared: {
    coverageNote:
      "Rapporteret af de besøgendes browsere via Network Error Logging, som kun Chromium-baserede " +
      "browsere understøtter. Firefox, Safari og trafik, der ikke kommer fra browsere, er ikke med, så " +
      "de reelle tal er højere.",
    aboutTheseNumbers: "Om disse tal",

    period: "Periode",
    lastDays: (days: number) => `Seneste ${days} dage`,
    host: "Host",
    filterByHost: "Filtrer efter host",
    allHosts: "Alle hosts",

    noDataForPeriod: "Ingen data for denne periode.",
    chartAriaLabel: "Fejl pr. dag i den valgte periode",
    chartTooltip: (day: string, count: number) =>
      count === 1 ? `${day}: 1 fejl` : `${day}: ${count} fejl`,
    chartPeak: (peak: string) => `top ${peak}/dag`,

    errorTypeDns: "DNS",
    errorTypeConnection: "Forbindelse",
    errorTypeCertificate: "Certifikat",
    errorTypeHttpError: "HTTP-fejl",
    errorTypeHttpProtocol: "HTTP-protokol",
  },

  errorDashboardOverview: {
    label: "Fejl",
    headline: "Fejl rapporteret af besøgende",

    emailMeAboutSpikes: "Send mig en e-mail ved fejlspidser",
    subscribedNoEmailHeadline: "Tilmeldt, men e-mail er ikke konfigureret",
    subscribedNoEmailMessage:
      "Umbraco har ingen SMTP-konfiguration, så advarselsmails kan ikke leveres. " +
      "Angiv Umbraco:CMS:Global:Smtp (en From-adresse plus enten en Host eller en PickupDirectoryLocation).",
    alertsOnHeadline: "Advarsler til",
    alertsOnMessage: "Du får en e-mail, når fejlraten på dette websted ser unormal ud.",
    alertsOffHeadline: "Advarsler fra",
    alertsOffMessage: "Du modtager ikke længere fejladvarsler.",

    statLast24Hours: "Seneste 24 timer",
    statErrorRate: "Anslået fejlrate",
    statErrorRateHint: (requests: string) => `af ~${requests} forespørgsler i stikprøven`,
    statNotYetCounted: "Endnu ikke talt med",
    statNotYetCountedHint: "samles hver time",

    isThisUnusual: "Er det usædvanligt?",
    noAssessment: "Ingen vurdering tilgængelig.",
    aboveNormal: "Over normalen",
    normal: "Normal",
    howJudged: (baselineDays: number) =>
      `Vurderet ud fra de ${baselineDays} dage før i dag med medianen og dens absolutte afvigelse - ` +
      "så tærsklen tilpasser sig, hvor meget netop dette websted normalt svinger, i stedet for et " +
      "fast antal fejl.",

    explanationInsufficientHistory: (days: string, required: string) =>
      `Kun ${days} dages historik; der skal ${required} til, før noget vurderes.`,
    explanationBelowFloor: (observed: string, floor: string) =>
      `${observed} fejl er under minimum på ${floor}.`,
    explanationBelowRatio: (observed: string, ratio: string, median: string) =>
      `${observed} er mindre end ${ratio}x de sædvanlige ${median}.`,
    explanationWithinSpread: (score: string, threshold: string) =>
      `Score ${score} er inden for den normale variation for dette websted (tærskel ${threshold}).`,
    explanationAnomalous: (observed: string, median: string, score: string) =>
      `${observed} fejl mod sædvanligvis ${median} - ${score} gange dette websteds normale variation.`,

    whatIsFailing: "Hvad der fejler",
    nothingReported: "Intet rapporteret i denne periode.",

    notYetAggregated: "Endnu ikke samlet",
    updatedAgo: (when: string) => `Opdateret ${when}`,
  },

  errorDashboardPages: {
    label: "Fejlsider",
    headline: "URL'er, hvor besøgende får fejl",
    description: "Værste først",

    columnPath: "Sti",
    columnProblem: "Problem",
    columnErrors: "Fejl",
    columnLastSeen: "Senest set",

    status: "Status",
    filterByStatus: "Filtrer efter statuskode",
    anyStatus: "Alle",
    totalUrls: (count: number) => (count === 1 ? "1 URL" : `${count} URL'er`),
    empty: "Ingen fejl rapporteret for denne periode.",

    editTitle: (url: string) => `Rediger ${url}`,
    showLinksAria: (path: string) => `Vis hvad der linker til ${path}`,
    hideLinksAria: (path: string) => `Skjul hvad der linker til ${path}`,
    showLinksTitle: "Vis hvad der linker hertil",
    hideLinksTitle: "Skjul hvad der linker hertil",

    unpublished: "Ikke udgivet",
    unpublishedTitle: "Siden findes, men er ikke udgivet",

    linkingTo: (path: string) => `Linker til <span class="path">${path}</span>`,
    noReferrers: (days: number) => `Ingen henvisninger registreret de seneste ${days} dage.`,
    referrerWindowNote: (retentionDays: number, rangeDays: number) =>
      `Henvisninger kommer fra rå rapporter, som gemmes i ${retentionDays} dage — kortere end ` +
      `perioden på ${rangeDays} dage ovenfor.`,
    referrerCount: (count: string) => `${count}x`,
    noReferrer: "Ingen henvisning — et direkte besøg, et bogmærke eller fjernet af en referrer-politik",

    otherPaths: "(andre stier)",

    missingAssetsNote:
      "Manglende filer - gamle billedstier, et favicon, et forældet script - udgør som regel det meste " +
      "af mængden her, ikke sider. Sorter efter sti for hurtigt at finde dem.",
  },

  errorDashboardAlerts: {
    label: "Fejladvarsler",

    alertHistory: "Advarselshistorik",
    recomputeNow: "Genberegn nu",
    recomputing: "Genberegner…",
    recomputedHeadline: "Genberegnet",
    recomputedWithAlert: (aggregated: number, pruned: number) =>
      `${aggregated} rapport(er) samlet, ${pruned} række(r) ryddet op og en advarsel udsendt.`,
    recomputedNoAlert: (aggregated: number, pruned: number) =>
      `${aggregated} rapport(er) samlet og ${pruned} række(r) ryddet op. Ingen ny advarsel blev udsendt.`,

    noAlerts: "Der er ikke udsendt nogen advarsler. Intet har set unormalt ud.",
    alertBody: (observed: string, median: string, score: string) =>
      `<span class="count">${observed}</span> fejl på 24 timer mod sædvanligvis ` +
      `<span class="count">${median}</span> pr. dag ` +
      `(<span class="count">${score}</span>x dette websteds normale variation).`,
    alertEmailed: (count: number) =>
      count === 1 ? "Sendt til 1 abonnent." : `Sendt til ${count} abonnenter.`,

    subscribers: "Abonnenter",
    noSubscribers: "Ingen er tilmeldt. Brugere tilmelder sig med kontakten på fanen Fejl.",
    lastEmailed: "sidst mailet",
    neverEmailed: "aldrig mailet",

    settings: "Indstillinger",
    emailNotConfigured: "E-mail er ikke konfigureret",
    emailNotConfiguredNote:
      "Umbraco har ingen SMTP-indstillinger, så advarsler ville blive kasseret uden varsel. Angiv " +
      "<code>Umbraco:CMS:Global:Smtp</code> med en <code>From</code>-adresse og enten en " +
      "<code>Host</code> eller en <code>PickupDirectoryLocation</code>.",

    settingAlerting: "Advarsler",
    settingCollectorPath: "Opsamlingssti",
    settingBaseline: "Referenceperiode",
    settingTriggerScore: "Udløserscore",
    settingMinimumErrors: "Minimum antal fejl",
    settingMinimumMultiple: "Minimumsfaktor",
    settingCooldown: "Pause mellem advarsler",
    settingRawRetention: "Opbevaring af rådata",
    settingRateLimit: "Hastighedsgrænse for opsamling",
    settingAcceptedHosts: "Accepterede hosts",
    settingSuccessSampling: "Stikprøve af gennemførte forespørgsler",

    on: "Til",
    off: "Fra",
    baselineValue: (days: number, minimum: number) => `${days} dage (min. ${minimum})`,
    minimumMultipleValue: (ratio: string) => `${ratio}x det sædvanlige`,
    cooldownValue: (hours: number) => `${hours} timer`,
    rawRetentionValue: (days: number) => `${days} dage`,
    rateLimitValue: (perMinute: number) => `${perMinute} payloads/min pr. IP`,
    requestHostOnly: "Kun forespørgslens host",
    successSamplingValue: (percentage: string) => `${percentage} % af de gennemførte forespørgsler`,
    successSamplingOff: "Fra - ingen nævner for trafikken",

    thresholdNote:
      "En advarsel udsendes, når de seneste 24 timer overskrider alle tærsklerne ovenfor på én gang. " +
      "Scoren er afstanden til medianen for referencedagene, målt i mediane absolutte afvigelser, så " +
      "et websted med et naturligt svingende antal fejl kræver et større spring end et roligt websted.",
    noDomainsNote:
      "Der er ikke konfigureret nogen Umbraco-domæner, så opsamlingen kan kun sammenligne en rapport " +
      "med forespørgslens egen <code>Host</code>-header — som afsenderen selv angiver. Konfigurer et " +
      "domæne i Umbraco, eller angiv værtsnavne under <code>ErrorDashboard:AllowedHosts</code>, for at " +
      "lukke det hul.",
  },
};

export default da satisfies UmbLocalizationDictionary;
