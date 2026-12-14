/**
 * Language Alias: it
 * Language Int Name: Italian
 * Language Local Name: Italiano
 * Language Culture: it
 *
 * Typed as `Translation<ErrorDashboardLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { ErrorDashboardLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const it: Translation<ErrorDashboardLocalizations> = {
  errorDashboardShared: {
    coverageNote:
      "Segnalato dai browser dei visitatori tramite Network Error Logging, supportato solo dai browser " +
      "basati su Chromium. Firefox, Safari e il traffico non proveniente da browser non sono " +
      "rappresentati, quindi i totali reali sono più alti.",
    aboutTheseNumbers: "Informazioni su questi numeri",

    period: "Periodo",
    lastDays: (days: number) => `Ultimi ${days} giorni`,
    host: "Host",
    filterByHost: "Filtra per host",
    allHosts: "Tutti gli host",

    noDataForPeriod: "Nessun dato per questo periodo.",
    chartAriaLabel: "Errori al giorno nel periodo selezionato",
    chartTooltip: (day: string, count: number) =>
      count === 1 ? `${day}: 1 errore` : `${day}: ${count} errori`,
    chartPeak: (peak: string) => `picco ${peak}/giorno`,

    errorTypeDns: "DNS",
    errorTypeConnection: "Connessione",
    errorTypeCertificate: "Certificato",
    errorTypeHttpError: "Errore HTTP",
    errorTypeHttpProtocol: "Protocollo HTTP",
  },

  errorDashboardOverview: {
    label: "Errori",
    headline: "Errori segnalati dai visitatori",

    emailMeAboutSpikes: "Avvisami via email dei picchi di errori",
    subscribedNoEmailHeadline: "Iscritto, ma l'email non è configurata",
    subscribedNoEmailMessage:
      "Umbraco non ha una configurazione SMTP, quindi le email di avviso non possono essere recapitate. " +
      "Imposta Umbraco:CMS:Global:Smtp (un indirizzo From più un Host o una PickupDirectoryLocation).",
    alertsOnHeadline: "Avvisi attivi",
    alertsOnMessage: "Riceverai un'email quando il tasso di errori di questo sito sembrerà anomalo.",
    alertsOffHeadline: "Avvisi disattivati",
    alertsOffMessage: "Non riceverai più avvisi sugli errori.",

    statLast24Hours: "Ultime 24 ore",
    statErrorRate: "Tasso di errori stimato",
    statErrorRateHint: (requests: string) => `su ~${requests} richieste campionate`,
    statNotYetCounted: "Non ancora conteggiato",
    statNotYetCountedHint: "aggregato ogni ora",

    isThisUnusual: "È insolito?",
    noAssessment: "Nessuna valutazione disponibile.",
    aboveNormal: "Sopra la norma",
    normal: "Nella norma",
    howJudged: (baselineDays: number) =>
      `Valutato rispetto ai ${baselineDays} giorni precedenti a oggi, usando la mediana e la sua ` +
      "deviazione assoluta: così la soglia si adatta a quanto è normalmente variabile questo sito, " +
      "invece che a un numero fisso di errori.",

    explanationInsufficientHistory: (days: string, required: string) =>
      `Solo ${days} giorni di storico; ne servono ${required} prima di poter valutare qualcosa.`,
    explanationBelowFloor: (observed: string, floor: string) =>
      `${observed} errori sono sotto la soglia minima di ${floor}.`,
    explanationBelowRatio: (observed: string, ratio: string, median: string) =>
      `${observed} è meno di ${ratio}x il valore abituale di ${median}.`,
    explanationWithinSpread: (score: string, threshold: string) =>
      `Il punteggio ${score} rientra nella variazione normale di questo sito (soglia ${threshold}).`,
    explanationAnomalous: (observed: string, median: string, score: string) =>
      `${observed} errori contro i ${median} abituali: ${score} volte la variazione normale di ` +
      "questo sito.",

    whatIsFailing: "Cosa non funziona",
    nothingReported: "Nessuna segnalazione in questo periodo.",

    notYetAggregated: "Non ancora aggregato",
    updatedAgo: (when: string) => `Aggiornato ${when}`,
  },

  errorDashboardPages: {
    label: "Pagine con errori",
    headline: "URL su cui i visitatori incontrano errori",
    description: "Le peggiori per prime",

    columnPath: "Percorso",
    columnProblem: "Problema",
    columnErrors: "Errori",
    columnLastSeen: "Ultima occorrenza",

    status: "Stato",
    filterByStatus: "Filtra per codice di stato",
    anyStatus: "Tutti",
    totalUrls: (count: number) => (count === 1 ? "1 URL" : `${count} URL`),
    empty: "Nessun errore segnalato in questo periodo.",

    editTitle: (url: string) => `Modifica ${url}`,
    showLinksAria: (path: string) => `Mostra cosa rimanda a ${path}`,
    hideLinksAria: (path: string) => `Nascondi cosa rimanda a ${path}`,
    showLinksTitle: "Mostra cosa rimanda qui",
    hideLinksTitle: "Nascondi cosa rimanda qui",

    unpublished: "Non pubblicata",
    unpublishedTitle: "La pagina esiste ma non è pubblicata",

    linkingTo: (path: string) => `Link a <span class="path">${path}</span>`,
    noReferrers: (days: number) => `Nessun referrer registrato negli ultimi ${days} giorni.`,
    referrerWindowNote: (retentionDays: number, rangeDays: number) =>
      `I referrer provengono dalle segnalazioni grezze, conservate per ${retentionDays} giorni: meno ` +
      `del periodo di ${rangeDays} giorni qui sopra.`,
    referrerCount: (count: string) => `${count}x`,
    noReferrer: "Nessun referrer: un accesso diretto, un segnalibro o rimosso da una referrer policy",

    otherPaths: "(altri percorsi)",

    missingAssetsNote:
      "Le risorse mancanti (vecchi percorsi di immagini, una favicon, uno script obsoleto) di solito " +
      "costituiscono la maggior parte del volume, non le pagine. Ordina per percorso per individuarle " +
      "rapidamente.",
  },

  errorDashboardAlerts: {
    label: "Avvisi di errore",

    alertHistory: "Cronologia avvisi",
    recomputeNow: "Ricalcola ora",
    recomputing: "Ricalcolo in corso…",
    recomputedHeadline: "Ricalcolato",
    // Labelled figures rather than "segnalazione/i", which reads badly in Italian.
    recomputedWithAlert: (aggregated: number, pruned: number) =>
      `Segnalazioni aggregate: ${aggregated}; righe eliminate: ${pruned}. È stato generato un avviso.`,
    recomputedNoAlert: (aggregated: number, pruned: number) =>
      `Segnalazioni aggregate: ${aggregated}; righe eliminate: ${pruned}. Non è stato generato nessun nuovo avviso.`,

    noAlerts: "Non è stato generato nessun avviso. Niente è sembrato anomalo.",
    alertBody: (observed: string, median: string, score: string) =>
      `<span class="count">${observed}</span> errori in 24 ore contro i ` +
      `<span class="count">${median}</span> abituali al giorno ` +
      `(<span class="count">${score}</span>x la variazione normale di questo sito).`,
    alertEmailed: (count: number) =>
      count === 1 ? "Email inviata a 1 iscritto." : `Email inviata a ${count} iscritti.`,

    subscribers: "Iscritti",
    noSubscribers: "Nessuno è iscritto. Gli utenti si iscrivono con l'interruttore nella scheda Errori.",
    lastEmailed: "ultima email",
    neverEmailed: "mai avvisato",

    settings: "Impostazioni",
    emailNotConfigured: "L'email non è configurata",
    emailNotConfiguredNote:
      "Umbraco non ha impostazioni SMTP, quindi gli avvisi verrebbero scartati senza notifica. Imposta " +
      "<code>Umbraco:CMS:Global:Smtp</code> con un indirizzo <code>From</code> e un " +
      "<code>Host</code> o una <code>PickupDirectoryLocation</code>.",

    settingAlerting: "Avvisi",
    settingCollectorPath: "Percorso del collettore",
    settingBaseline: "Periodo di riferimento",
    settingTriggerScore: "Punteggio di attivazione",
    settingMinimumErrors: "Errori minimi",
    settingMinimumMultiple: "Multiplo minimo",
    settingCooldown: "Pausa tra avvisi",
    settingRawRetention: "Conservazione dati grezzi",
    settingRateLimit: "Limite di frequenza del collettore",
    settingAcceptedHosts: "Host accettati",
    settingSuccessSampling: "Campionamento delle richieste riuscite",

    on: "Attivo",
    off: "Disattivato",
    baselineValue: (days: number, minimum: number) => `${days} giorni (min. ${minimum})`,
    minimumMultipleValue: (ratio: string) => `${ratio}x il valore abituale`,
    cooldownValue: (hours: number) => `${hours} ore`,
    rawRetentionValue: (days: number) => `${days} giorni`,
    rateLimitValue: (perMinute: number) => `${perMinute} payload/min per IP`,
    requestHostOnly: "Solo l'host della richiesta",
    successSamplingValue: (percentage: string) => `${percentage}% delle richieste riuscite`,
    successSamplingOff: "Disattivato: nessun denominatore per il traffico",

    thresholdNote:
      "Un avviso viene generato quando le ultime 24 ore superano contemporaneamente tutte le soglie " +
      "qui sopra. Il punteggio è la distanza dalla mediana dei giorni di riferimento, misurata in " +
      "deviazioni assolute mediane, quindi un sito con un numero di errori naturalmente variabile ha " +
      "bisogno di un salto più grande di uno tranquillo.",
    noDomainsNote:
      "Non sono configurati domini Umbraco, quindi il collettore può confrontare una segnalazione solo " +
      "con l'header <code>Host</code> della richiesta stessa, fornito da chi la invia. Configura un " +
      "dominio in Umbraco, o elenca i nomi host in <code>ErrorDashboard:AllowedHosts</code>, per " +
      "colmare questa lacuna.",
  },
};

export default it satisfies UmbLocalizationDictionary;
