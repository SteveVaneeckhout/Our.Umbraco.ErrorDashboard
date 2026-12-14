/**
 * Language Alias: fr
 * Language Int Name: French
 * Language Local Name: Français
 * Language Culture: fr
 *
 * Typed as `Translation<ErrorDashboardLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 *
 * French takes the singular for 0 as well as 1, hence `count <= 1` on the labels a zero can reach.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { ErrorDashboardLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const fr: Translation<ErrorDashboardLocalizations> = {
  errorDashboardShared: {
    coverageNote:
      "Signalé par les navigateurs des visiteurs via Network Error Logging, que seuls les navigateurs " +
      "basés sur Chromium prennent en charge. Firefox, Safari et le trafic hors navigateur ne sont pas " +
      "représentés : les totaux réels sont donc plus élevés.",
    aboutTheseNumbers: "À propos de ces chiffres",

    period: "Période",
    lastDays: (days: number) => `${days} derniers jours`,
    host: "Hôte",
    filterByHost: "Filtrer par hôte",
    allHosts: "Tous les hôtes",

    noDataForPeriod: "Aucune donnée pour cette période.",
    chartAriaLabel: "Erreurs par jour sur la période sélectionnée",
    chartTooltip: (day: string, count: number) =>
      count <= 1 ? `${day} : ${count} erreur` : `${day} : ${count} erreurs`,
    chartPeak: (peak: string) => `pic ${peak}/jour`,

    errorTypeDns: "DNS",
    errorTypeConnection: "Connexion",
    errorTypeCertificate: "Certificat",
    errorTypeHttpError: "Erreur HTTP",
    errorTypeHttpProtocol: "Protocole HTTP",
  },

  errorDashboardOverview: {
    label: "Erreurs",
    headline: "Erreurs signalées par les visiteurs",

    emailMeAboutSpikes: "M'avertir par e-mail des pics d'erreurs",
    subscribedNoEmailHeadline: "Abonné, mais l'e-mail n'est pas configuré",
    subscribedNoEmailMessage:
      "Umbraco n'a pas de configuration SMTP, les e-mails d'alerte ne peuvent donc pas être envoyés. " +
      "Définissez Umbraco:CMS:Global:Smtp (une adresse From et soit un Host, soit un PickupDirectoryLocation).",
    alertsOnHeadline: "Alertes activées",
    alertsOnMessage: "Vous recevrez un e-mail lorsque le taux d'erreurs de ce site semblera anormal.",
    alertsOffHeadline: "Alertes désactivées",
    alertsOffMessage: "Vous ne recevrez plus d'alertes d'erreurs.",

    statLast24Hours: "Dernières 24 heures",
    statErrorRate: "Taux d'erreurs estimé",
    statErrorRateHint: (requests: string) => `sur ~${requests} requêtes échantillonnées`,
    statNotYetCounted: "Pas encore comptabilisé",
    statNotYetCountedHint: "regroupé toutes les heures",

    isThisUnusual: "Est-ce inhabituel ?",
    noAssessment: "Aucune évaluation disponible.",
    aboveNormal: "Au-dessus de la normale",
    normal: "Normal",
    howJudged: (baselineDays: number) =>
      `Évalué par rapport aux ${baselineDays} jours précédant aujourd'hui, à l'aide de la médiane et ` +
      "de son écart absolu – le seuil s'adapte ainsi à la variabilité habituelle de ce site plutôt " +
      "qu'à un nombre fixe d'erreurs.",

    explanationInsufficientHistory: (days: string, required: string) =>
      `Seulement ${days} jours d'historique ; il en faut ${required} avant toute évaluation.`,
    explanationBelowFloor: (observed: string, floor: string) =>
      `${observed} erreurs, c'est sous le plancher de ${floor}.`,
    explanationBelowRatio: (observed: string, ratio: string, median: string) =>
      `${observed}, c'est moins de ${ratio}x la valeur habituelle de ${median}.`,
    explanationWithinSpread: (score: string, threshold: string) =>
      `Le score de ${score} reste dans la variation normale de ce site (seuil ${threshold}).`,
    explanationAnomalous: (observed: string, median: string, score: string) =>
      `${observed} erreurs contre ${median} habituellement – ${score} fois la variation normale de ` +
      "ce site.",

    whatIsFailing: "Ce qui échoue",
    nothingReported: "Rien n'a été signalé sur cette période.",

    notYetAggregated: "Pas encore regroupé",
    updatedAgo: (when: string) => `Mis à jour ${when}`,
  },

  errorDashboardPages: {
    label: "Pages en erreur",
    headline: "Les URL sur lesquelles les visiteurs rencontrent des erreurs",
    description: "Les pires en premier",

    columnPath: "Chemin",
    columnProblem: "Problème",
    columnErrors: "Erreurs",
    columnLastSeen: "Dernière occurrence",

    status: "Statut",
    filterByStatus: "Filtrer par code de statut",
    anyStatus: "Tous",
    totalUrls: (count: number) => `${count} URL`,
    empty: "Aucune erreur signalée pour cette période.",

    editTitle: (url: string) => `Modifier ${url}`,
    showLinksAria: (path: string) => `Afficher ce qui pointe vers ${path}`,
    hideLinksAria: (path: string) => `Masquer ce qui pointe vers ${path}`,
    showLinksTitle: "Afficher ce qui pointe ici",
    hideLinksTitle: "Masquer ce qui pointe ici",

    unpublished: "Non publiée",
    unpublishedTitle: "La page existe mais n'est pas publiée",

    linkingTo: (path: string) => `Liens vers <span class="path">${path}</span>`,
    noReferrers: (days: number) => `Aucun référent enregistré au cours des ${days} derniers jours.`,
    referrerWindowNote: (retentionDays: number, rangeDays: number) =>
      `Les référents proviennent des rapports bruts, conservés ${retentionDays} jours — moins que la ` +
      `période de ${rangeDays} jours ci-dessus.`,
    referrerCount: (count: string) => `${count}x`,
    noReferrer: "Aucun référent — un accès direct, un favori, ou masqué par une politique de référent",

    otherPaths: "(autres chemins)",

    missingAssetsNote:
      "Les fichiers manquants – anciens chemins d'images, un favicon, un script obsolète – représentent " +
      "généralement l'essentiel du volume ici, plus que les pages. Triez par chemin pour les repérer " +
      "rapidement.",
  },

  errorDashboardAlerts: {
    label: "Alertes d'erreurs",

    alertHistory: "Historique des alertes",
    recomputeNow: "Recalculer maintenant",
    recomputing: "Recalcul en cours…",
    recomputedHeadline: "Recalculé",
    recomputedWithAlert: (aggregated: number, pruned: number) =>
      `${aggregated} rapport(s) regroupé(s), ${pruned} ligne(s) purgée(s) et une alerte déclenchée.`,
    recomputedNoAlert: (aggregated: number, pruned: number) =>
      `${aggregated} rapport(s) regroupé(s) et ${pruned} ligne(s) purgée(s). Aucune nouvelle alerte n'a été déclenchée.`,

    noAlerts: "Aucune alerte n'a été déclenchée. Rien n'a semblé anormal.",
    alertBody: (observed: string, median: string, score: string) =>
      `<span class="count">${observed}</span> erreurs en 24 h contre ` +
      `<span class="count">${median}</span> par jour habituellement ` +
      `(<span class="count">${score}</span>x la variation normale de ce site).`,
    alertEmailed: (count: number) =>
      count === 1 ? "1 abonné averti par e-mail." : `${count} abonnés avertis par e-mail.`,

    subscribers: "Abonnés",
    noSubscribers: "Personne n'est abonné. Les utilisateurs s'abonnent via l'interrupteur de l'onglet Erreurs.",
    lastEmailed: "dernier e-mail",
    neverEmailed: "jamais averti",

    settings: "Paramètres",
    emailNotConfigured: "L'e-mail n'est pas configuré",
    emailNotConfiguredNote:
      "Umbraco n'a pas de paramètres SMTP, les alertes seraient donc ignorées sans avertissement. " +
      "Définissez <code>Umbraco:CMS:Global:Smtp</code> avec une adresse <code>From</code> et soit un " +
      "<code>Host</code>, soit un <code>PickupDirectoryLocation</code>.",

    settingAlerting: "Alertes",
    settingCollectorPath: "Chemin du collecteur",
    settingBaseline: "Période de référence",
    settingTriggerScore: "Score de déclenchement",
    settingMinimumErrors: "Nombre minimal d'erreurs",
    settingMinimumMultiple: "Multiple minimal",
    settingCooldown: "Délai entre alertes",
    settingRawRetention: "Conservation des données brutes",
    settingRateLimit: "Limite de débit du collecteur",
    settingAcceptedHosts: "Hôtes acceptés",
    settingSuccessSampling: "Échantillonnage des succès",

    on: "Activé",
    off: "Désactivé",
    baselineValue: (days: number, minimum: number) => `${days} jours (min. ${minimum})`,
    minimumMultipleValue: (ratio: string) => `${ratio}x la valeur habituelle`,
    cooldownValue: (hours: number) => `${hours} heures`,
    rawRetentionValue: (days: number) => `${days} jours`,
    rateLimitValue: (perMinute: number) => `${perMinute} envois/min par IP`,
    requestHostOnly: "Hôte de la requête uniquement",
    successSamplingValue: (percentage: string) => `${percentage} % des requêtes réussies`,
    successSamplingOff: "Désactivé – pas de dénominateur de trafic",

    thresholdNote:
      "Une alerte se déclenche lorsque les dernières 24 heures dépassent tous les seuils ci-dessus à " +
      "la fois. Le score est l'écart à la médiane des jours de référence, mesuré en écarts absolus " +
      "médians : un site dont le nombre d'erreurs varie naturellement beaucoup a besoin d'un saut plus " +
      "important qu'un site calme.",
    noDomainsNote:
      "Aucun domaine Umbraco n'est configuré : le collecteur ne peut donc comparer un rapport qu'à " +
      "l'en-tête <code>Host</code> de la requête elle-même — fourni par l'appelant. Configurez un " +
      "domaine dans Umbraco, ou listez des noms d'hôte sous <code>ErrorDashboard:AllowedHosts</code>, " +
      "pour combler cette lacune.",
  },
};

export default fr satisfies UmbLocalizationDictionary;
