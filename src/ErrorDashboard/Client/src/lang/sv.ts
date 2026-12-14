/**
 * Language Alias: sv
 * Language Int Name: Swedish
 * Language Local Name: Svenska
 * Language Culture: sv
 *
 * Typed as `Translation<ErrorDashboardLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { ErrorDashboardLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const sv: Translation<ErrorDashboardLocalizations> = {
  errorDashboardShared: {
    coverageNote:
      "Rapporterat av besökarnas webbläsare via Network Error Logging, som bara Chromium-baserade " +
      "webbläsare stöder. Firefox, Safari och trafik som inte kommer från webbläsare finns inte med, " +
      "så de verkliga siffrorna är högre.",
    aboutTheseNumbers: "Om de här siffrorna",

    period: "Period",
    lastDays: (days: number) => `Senaste ${days} dagarna`,
    host: "Värd",
    filterByHost: "Filtrera efter värd",
    allHosts: "Alla värdar",

    noDataForPeriod: "Inga data för den här perioden.",
    chartAriaLabel: "Fel per dag under den valda perioden",
    chartTooltip: (day: string, count: number) =>
      count === 1 ? `${day}: 1 fel` : `${day}: ${count} fel`,
    chartPeak: (peak: string) => `topp ${peak}/dag`,

    errorTypeDns: "DNS",
    errorTypeConnection: "Anslutning",
    errorTypeCertificate: "Certifikat",
    errorTypeHttpError: "HTTP-fel",
    errorTypeHttpProtocol: "HTTP-protokoll",
  },

  errorDashboardOverview: {
    label: "Fel",
    headline: "Fel som rapporterats av besökare",

    emailMeAboutSpikes: "Mejla mig vid feltoppar",
    subscribedNoEmailHeadline: "Prenumererar, men e-post är inte konfigurerad",
    subscribedNoEmailMessage:
      "Umbraco saknar SMTP-konfiguration, så varningsmejl kan inte levereras. " +
      "Ange Umbraco:CMS:Global:Smtp (en From-adress plus antingen en Host eller en PickupDirectoryLocation).",
    alertsOnHeadline: "Varningar på",
    alertsOnMessage: "Du får ett mejl när felfrekvensen på den här webbplatsen ser onormal ut.",
    alertsOffHeadline: "Varningar av",
    alertsOffMessage: "Du får inte längre några felvarningar.",

    statLast24Hours: "Senaste 24 timmarna",
    statErrorRate: "Uppskattad felfrekvens",
    statErrorRateHint: (requests: string) => `av ~${requests} begäranden i stickprovet`,
    statNotYetCounted: "Inte räknat än",
    statNotYetCountedHint: "sammanställs varje timme",

    isThisUnusual: "Är det här ovanligt?",
    noAssessment: "Ingen bedömning tillgänglig.",
    aboveNormal: "Över det normala",
    normal: "Normalt",
    howJudged: (baselineDays: number) =>
      `Bedömt mot de ${baselineDays} dagarna före i dag, med medianen och dess absoluta avvikelse - ` +
      "så tröskeln anpassar sig efter hur mycket just den här webbplatsen brukar variera, i stället " +
      "för ett fast antal fel.",

    explanationInsufficientHistory: (days: string, required: string) =>
      `Bara ${days} dagars historik; ${required} behövs innan något bedöms.`,
    explanationBelowFloor: (observed: string, floor: string) =>
      `${observed} fel är under golvet på ${floor}.`,
    explanationBelowRatio: (observed: string, ratio: string, median: string) =>
      `${observed} är mindre än ${ratio}x de vanliga ${median}.`,
    explanationWithinSpread: (score: string, threshold: string) =>
      `Poängen ${score} ligger inom den normala variationen för den här webbplatsen (tröskel ${threshold}).`,
    explanationAnomalous: (observed: string, median: string, score: string) =>
      `${observed} fel mot vanligtvis ${median} - ${score} gånger den här webbplatsens normala ` +
      "variation.",

    whatIsFailing: "Vad som går fel",
    nothingReported: "Inget rapporterat under den här perioden.",

    notYetAggregated: "Inte sammanställt än",
    updatedAgo: (when: string) => `Uppdaterad ${when}`,
  },

  errorDashboardPages: {
    label: "Felsidor",
    headline: "URL:er där besökare får fel",
    description: "Värst först",

    columnPath: "Sökväg",
    columnProblem: "Problem",
    columnErrors: "Fel",
    columnLastSeen: "Senast sedd",

    status: "Status",
    filterByStatus: "Filtrera efter statuskod",
    anyStatus: "Alla",
    totalUrls: (count: number) => (count === 1 ? "1 URL" : `${count} URL:er`),
    empty: "Inga fel rapporterade för den här perioden.",

    editTitle: (url: string) => `Redigera ${url}`,
    showLinksAria: (path: string) => `Visa vad som länkar till ${path}`,
    hideLinksAria: (path: string) => `Dölj vad som länkar till ${path}`,
    showLinksTitle: "Visa vad som länkar hit",
    hideLinksTitle: "Dölj vad som länkar hit",

    unpublished: "Opublicerad",
    unpublishedTitle: "Sidan finns men är inte publicerad",

    linkingTo: (path: string) => `Länkar till <span class="path">${path}</span>`,
    noReferrers: (days: number) => `Inga hänvisningar registrerade de senaste ${days} dagarna.`,
    referrerWindowNote: (retentionDays: number, rangeDays: number) =>
      `Hänvisningar kommer från råa rapporter, som sparas i ${retentionDays} dagar – kortare än ` +
      `perioden på ${rangeDays} dagar ovan.`,
    referrerCount: (count: string) => `${count}x`,
    noReferrer: "Ingen hänvisning – ett direktbesök, ett bokmärke eller borttagen av en referrer-policy",

    otherPaths: "(andra sökvägar)",

    missingAssetsNote:
      "Saknade filer - gamla bildsökvägar, en favicon, ett inaktuellt skript - står oftast för det " +
      "mesta av volymen här, inte sidor. Sortera efter sökväg för att snabbt hitta dem.",
  },

  errorDashboardAlerts: {
    label: "Felvarningar",

    alertHistory: "Varningshistorik",
    recomputeNow: "Beräkna om nu",
    recomputing: "Beräknar…",
    recomputedHeadline: "Omberäknat",
    recomputedWithAlert: (aggregated: number, pruned: number) =>
      `${aggregated} rapport(er) sammanställda, ${pruned} rad(er) rensade och en varning utlöst.`,
    recomputedNoAlert: (aggregated: number, pruned: number) =>
      `${aggregated} rapport(er) sammanställda och ${pruned} rad(er) rensade. Ingen ny varning utlöstes.`,

    noAlerts: "Inga varningar har utlösts. Inget har sett onormalt ut.",
    alertBody: (observed: string, median: string, score: string) =>
      `<span class="count">${observed}</span> fel på 24 timmar mot vanligtvis ` +
      `<span class="count">${median}</span> per dag ` +
      `(<span class="count">${score}</span>x den här webbplatsens normala variation).`,
    alertEmailed: (count: number) =>
      count === 1 ? "Mejlade 1 prenumerant." : `Mejlade ${count} prenumeranter.`,

    subscribers: "Prenumeranter",
    noSubscribers: "Ingen prenumererar. Användare anmäler sig med reglaget på fliken Fel.",
    lastEmailed: "senast mejlad",
    neverEmailed: "aldrig mejlad",

    settings: "Inställningar",
    emailNotConfigured: "E-post är inte konfigurerad",
    emailNotConfiguredNote:
      "Umbraco saknar SMTP-inställningar, så varningar skulle tyst kastas bort. Ange " +
      "<code>Umbraco:CMS:Global:Smtp</code> med en <code>From</code>-adress och antingen en " +
      "<code>Host</code> eller en <code>PickupDirectoryLocation</code>.",

    settingAlerting: "Varningar",
    settingCollectorPath: "Insamlingssökväg",
    settingBaseline: "Referensperiod",
    settingTriggerScore: "Utlösande poäng",
    settingMinimumErrors: "Minsta antal fel",
    settingMinimumMultiple: "Minsta faktor",
    settingCooldown: "Paus mellan varningar",
    settingRawRetention: "Lagring av rådata",
    settingRateLimit: "Hastighetsgräns för insamling",
    settingAcceptedHosts: "Godkända värdar",
    settingSuccessSampling: "Stickprov av lyckade begäranden",

    on: "På",
    off: "Av",
    baselineValue: (days: number, minimum: number) => `${days} dagar (minst ${minimum})`,
    minimumMultipleValue: (ratio: string) => `${ratio}x det vanliga`,
    cooldownValue: (hours: number) => `${hours} timmar`,
    rawRetentionValue: (days: number) => `${days} dagar`,
    rateLimitValue: (perMinute: number) => `${perMinute} payloads/min per IP`,
    requestHostOnly: "Endast begärans värd",
    successSamplingValue: (percentage: string) => `${percentage} % av lyckade begäranden`,
    successSamplingOff: "Av - ingen nämnare för trafiken",

    thresholdNote:
      "En varning utlöses när de senaste 24 timmarna överskrider alla trösklar ovan samtidigt. " +
      "Poängen är avståndet till medianen för referensdagarna, mätt i mediana absoluta avvikelser, så " +
      "en webbplats med naturligt varierande antal fel behöver ett större hopp än en lugn.",
    noDomainsNote:
      "Inga Umbraco-domäner är konfigurerade, så insamlingen kan bara jämföra en rapport med " +
      "begärans egen <code>Host</code>-header – som anroparen själv anger. Konfigurera en domän i " +
      "Umbraco, eller ange värdnamn under <code>ErrorDashboard:AllowedHosts</code>, för att täppa till " +
      "det hålet.",
  },
};

export default sv satisfies UmbLocalizationDictionary;
