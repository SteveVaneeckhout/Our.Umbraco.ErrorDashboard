/**
 * Language Alias: nb
 * Language Int Name: Norwegian Bokmål
 * Language Local Name: Norsk bokmål
 * Language Culture: nb
 *
 * Typed as `Translation<ErrorDashboardLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { ErrorDashboardLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const nb: Translation<ErrorDashboardLocalizations> = {
  errorDashboardShared: {
    coverageNote:
      "Rapportert av de besøkendes nettlesere via Network Error Logging, som bare Chromium-baserte " +
      "nettlesere støtter. Firefox, Safari og trafikk som ikke kommer fra nettlesere, er ikke med, så " +
      "de reelle tallene er høyere.",
    aboutTheseNumbers: "Om disse tallene",

    period: "Periode",
    lastDays: (days: number) => `Siste ${days} dager`,
    host: "Vert",
    filterByHost: "Filtrer etter vert",
    allHosts: "Alle verter",

    noDataForPeriod: "Ingen data for denne perioden.",
    chartAriaLabel: "Feil per dag i den valgte perioden",
    chartTooltip: (day: string, count: number) =>
      count === 1 ? `${day}: 1 feil` : `${day}: ${count} feil`,
    chartPeak: (peak: string) => `topp ${peak}/dag`,

    errorTypeDns: "DNS",
    errorTypeConnection: "Tilkobling",
    errorTypeCertificate: "Sertifikat",
    errorTypeHttpError: "HTTP-feil",
    errorTypeHttpProtocol: "HTTP-protokoll",
  },

  errorDashboardOverview: {
    label: "Feil",
    headline: "Feil rapportert av besøkende",

    emailMeAboutSpikes: "Send meg e-post ved feiltopper",
    subscribedNoEmailHeadline: "Påmeldt, men e-post er ikke konfigurert",
    subscribedNoEmailMessage:
      "Umbraco har ingen SMTP-konfigurasjon, så varslings-e-poster kan ikke leveres. " +
      "Angi Umbraco:CMS:Global:Smtp (en From-adresse pluss enten en Host eller en PickupDirectoryLocation).",
    alertsOnHeadline: "Varsler på",
    alertsOnMessage: "Du får en e-post når feilraten på dette nettstedet ser unormal ut.",
    alertsOffHeadline: "Varsler av",
    alertsOffMessage: "Du får ikke lenger feilvarsler.",

    statLast24Hours: "Siste 24 timer",
    statErrorRate: "Anslått feilrate",
    statErrorRateHint: (requests: string) => `av ~${requests} forespørsler i utvalget`,
    statNotYetCounted: "Ikke talt ennå",
    statNotYetCountedHint: "samles hver time",

    isThisUnusual: "Er dette uvanlig?",
    noAssessment: "Ingen vurdering tilgjengelig.",
    aboveNormal: "Over normalen",
    normal: "Normal",
    howJudged: (baselineDays: number) =>
      `Vurdert mot de ${baselineDays} dagene før i dag, ut fra medianen og dens absolutte avvik - ` +
      "så terskelen tilpasser seg hvor mye akkurat dette nettstedet vanligvis svinger, i stedet for " +
      "et fast antall feil.",

    explanationInsufficientHistory: (days: string, required: string) =>
      `Bare ${days} dager med historikk; det trengs ${required} før noe vurderes.`,
    explanationBelowFloor: (observed: string, floor: string) =>
      `${observed} feil er under minimumet på ${floor}.`,
    explanationBelowRatio: (observed: string, ratio: string, median: string) =>
      `${observed} er mindre enn ${ratio}x de vanlige ${median}.`,
    explanationWithinSpread: (score: string, threshold: string) =>
      `Poengsum ${score} er innenfor den normale variasjonen for dette nettstedet (terskel ${threshold}).`,
    explanationAnomalous: (observed: string, median: string, score: string) =>
      `${observed} feil mot vanligvis ${median} - ${score} ganger den normale variasjonen for dette ` +
      "nettstedet.",

    whatIsFailing: "Hva som feiler",
    nothingReported: "Ingenting rapportert i denne perioden.",

    notYetAggregated: "Ikke samlet ennå",
    updatedAgo: (when: string) => `Oppdatert ${when}`,
  },

  errorDashboardPages: {
    label: "Feilsider",
    headline: "URL-er der besøkende får feil",
    description: "Verst først",

    columnPath: "Sti",
    columnProblem: "Problem",
    columnErrors: "Feil",
    columnLastSeen: "Sist sett",

    status: "Status",
    filterByStatus: "Filtrer etter statuskode",
    anyStatus: "Alle",
    totalUrls: (count: number) => (count === 1 ? "1 URL" : `${count} URL-er`),
    empty: "Ingen feil rapportert for denne perioden.",

    editTitle: (url: string) => `Rediger ${url}`,
    showLinksAria: (path: string) => `Vis hva som lenker til ${path}`,
    hideLinksAria: (path: string) => `Skjul hva som lenker til ${path}`,
    showLinksTitle: "Vis hva som lenker hit",
    hideLinksTitle: "Skjul hva som lenker hit",

    unpublished: "Ikke publisert",
    unpublishedTitle: "Siden finnes, men er ikke publisert",

    linkingTo: (path: string) => `Lenker til <span class="path">${path}</span>`,
    noReferrers: (days: number) => `Ingen henvisninger registrert de siste ${days} dagene.`,
    referrerWindowNote: (retentionDays: number, rangeDays: number) =>
      `Henvisninger kommer fra rå rapporter, som lagres i ${retentionDays} dager — kortere enn ` +
      `perioden på ${rangeDays} dager ovenfor.`,
    referrerCount: (count: string) => `${count}x`,
    noReferrer: "Ingen henvisning — et direkte besøk, et bokmerke eller fjernet av en referrer-policy",

    otherPaths: "(andre stier)",

    missingAssetsNote:
      "Manglende filer - gamle bildestier, et favicon, et utdatert skript - utgjør som regel " +
      "mesteparten av volumet her, ikke sider. Sorter etter sti for å finne dem raskt.",
  },

  errorDashboardAlerts: {
    label: "Feilvarsler",

    alertHistory: "Varslingshistorikk",
    recomputeNow: "Beregn på nytt nå",
    recomputing: "Beregner…",
    recomputedHeadline: "Beregnet på nytt",
    recomputedWithAlert: (aggregated: number, pruned: number) =>
      `${aggregated} rapport(er) samlet, ${pruned} rad(er) ryddet bort og et varsel sendt.`,
    recomputedNoAlert: (aggregated: number, pruned: number) =>
      `${aggregated} rapport(er) samlet og ${pruned} rad(er) ryddet bort. Ingen nye varsler ble sendt.`,

    noAlerts: "Ingen varsler er sendt. Ingenting har sett unormalt ut.",
    alertBody: (observed: string, median: string, score: string) =>
      `<span class="count">${observed}</span> feil på 24 timer mot vanligvis ` +
      `<span class="count">${median}</span> per dag ` +
      `(<span class="count">${score}</span>x den normale variasjonen for dette nettstedet).`,
    alertEmailed: (count: number) =>
      count === 1 ? "Sendt til 1 abonnent." : `Sendt til ${count} abonnenter.`,

    subscribers: "Abonnenter",
    noSubscribers: "Ingen er påmeldt. Brukere melder seg på med bryteren på fanen Feil.",
    lastEmailed: "sist varslet",
    neverEmailed: "aldri varslet",

    settings: "Innstillinger",
    emailNotConfigured: "E-post er ikke konfigurert",
    emailNotConfiguredNote:
      "Umbraco har ingen SMTP-innstillinger, så varsler ville blitt forkastet i det stille. Angi " +
      "<code>Umbraco:CMS:Global:Smtp</code> med en <code>From</code>-adresse og enten en " +
      "<code>Host</code> eller en <code>PickupDirectoryLocation</code>.",

    settingAlerting: "Varsling",
    settingCollectorPath: "Innsamlingssti",
    settingBaseline: "Referanseperiode",
    settingTriggerScore: "Utløsende poengsum",
    settingMinimumErrors: "Minste antall feil",
    settingMinimumMultiple: "Minste faktor",
    settingCooldown: "Pause mellom varsler",
    settingRawRetention: "Lagring av rådata",
    settingRateLimit: "Hastighetsgrense for innsamling",
    settingAcceptedHosts: "Godkjente verter",
    settingSuccessSampling: "Utvalg av vellykkede forespørsler",

    on: "På",
    off: "Av",
    baselineValue: (days: number, minimum: number) => `${days} dager (min. ${minimum})`,
    minimumMultipleValue: (ratio: string) => `${ratio}x det vanlige`,
    cooldownValue: (hours: number) => `${hours} timer`,
    rawRetentionValue: (days: number) => `${days} dager`,
    rateLimitValue: (perMinute: number) => `${perMinute} payloads/min per IP`,
    requestHostOnly: "Bare forespørselens vert",
    successSamplingValue: (percentage: string) => `${percentage} % av vellykkede forespørsler`,
    successSamplingOff: "Av - ingen nevner for trafikken",

    thresholdNote:
      "Et varsel sendes når de siste 24 timene overskrider alle tersklene ovenfor samtidig. " +
      "Poengsummen er avstanden til medianen for referansedagene, målt i mediane absolutte avvik, så " +
      "et nettsted med naturlig svingende antall feil trenger et større hopp enn et rolig nettsted.",
    noDomainsNote:
      "Ingen Umbraco-domener er konfigurert, så innsamlingen kan bare sammenligne en rapport med " +
      "forespørselens egen <code>Host</code>-header — som avsenderen selv oppgir. Konfigurer et domene " +
      "i Umbraco, eller oppgi vertsnavn under <code>ErrorDashboard:AllowedHosts</code>, for å tette " +
      "det hullet.",
  },
};

export default nb satisfies UmbLocalizationDictionary;
