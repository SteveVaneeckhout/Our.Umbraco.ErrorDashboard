/**
 * Language Alias: es
 * Language Int Name: Spanish
 * Language Local Name: Español
 * Language Culture: es
 *
 * Typed as `Translation<ErrorDashboardLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { ErrorDashboardLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const es: Translation<ErrorDashboardLocalizations> = {
  errorDashboardShared: {
    coverageNote:
      "Notificado por los navegadores de los visitantes mediante Network Error Logging, que solo " +
      "admiten los navegadores basados en Chromium. Firefox, Safari y el tráfico que no procede de " +
      "navegadores no están representados, así que los totales reales son mayores.",
    aboutTheseNumbers: "Sobre estas cifras",

    period: "Periodo",
    lastDays: (days: number) => `Últimos ${days} días`,
    host: "Host",
    filterByHost: "Filtrar por host",
    allHosts: "Todos los hosts",

    noDataForPeriod: "No hay datos para este periodo.",
    chartAriaLabel: "Errores por día en el periodo seleccionado",
    chartTooltip: (day: string, count: number) =>
      count === 1 ? `${day}: 1 error` : `${day}: ${count} errores`,
    chartPeak: (peak: string) => `pico ${peak}/día`,

    errorTypeDns: "DNS",
    errorTypeConnection: "Conexión",
    errorTypeCertificate: "Certificado",
    errorTypeHttpError: "Error HTTP",
    errorTypeHttpProtocol: "Protocolo HTTP",
  },

  errorDashboardOverview: {
    label: "Errores",
    headline: "Errores notificados por los visitantes",

    emailMeAboutSpikes: "Avisarme por correo de picos de errores",
    subscribedNoEmailHeadline: "Suscrito, pero el correo no está configurado",
    subscribedNoEmailMessage:
      "Umbraco no tiene configuración SMTP, así que los correos de alerta no se pueden enviar. " +
      "Configura Umbraco:CMS:Global:Smtp (una dirección From y además un Host o un PickupDirectoryLocation).",
    alertsOnHeadline: "Alertas activadas",
    alertsOnMessage: "Recibirás un correo cuando la tasa de errores de este sitio parezca anómala.",
    alertsOffHeadline: "Alertas desactivadas",
    alertsOffMessage: "Ya no recibirás alertas de errores.",

    statLast24Hours: "Últimas 24 horas",
    statErrorRate: "Tasa de errores estimada",
    statErrorRateHint: (requests: string) => `de ~${requests} solicitudes muestreadas`,
    statNotYetCounted: "Aún sin contar",
    statNotYetCountedHint: "se agrupa cada hora",

    isThisUnusual: "¿Es esto inusual?",
    noAssessment: "No hay evaluación disponible.",
    aboveNormal: "Por encima de lo normal",
    normal: "Normal",
    howJudged: (baselineDays: number) =>
      `Evaluado frente a los ${baselineDays} días anteriores a hoy, usando la mediana y su desviación ` +
      "absoluta: así el umbral se adapta a lo variable que es normalmente este sitio, en lugar de a " +
      "un número fijo de errores.",

    explanationInsufficientHistory: (days: string, required: string) =>
      `Solo hay ${days} días de historial; hacen falta ${required} antes de evaluar nada.`,
    explanationBelowFloor: (observed: string, floor: string) =>
      `${observed} errores está por debajo del mínimo de ${floor}.`,
    explanationBelowRatio: (observed: string, ratio: string, median: string) =>
      `${observed} es menos de ${ratio}x el valor habitual de ${median}.`,
    explanationWithinSpread: (score: string, threshold: string) =>
      `La puntuación ${score} está dentro de la variación normal de este sitio (umbral ${threshold}).`,
    explanationAnomalous: (observed: string, median: string, score: string) =>
      `${observed} errores frente a los ${median} habituales: ${score} veces la variación normal de ` +
      "este sitio.",

    whatIsFailing: "Qué está fallando",
    nothingReported: "No se ha notificado nada en este periodo.",

    notYetAggregated: "Aún sin agrupar",
    updatedAgo: (when: string) => `Actualizado ${when}`,
  },

  errorDashboardPages: {
    label: "Páginas con errores",
    headline: "URL en las que los visitantes encuentran errores",
    description: "Las peores primero",

    columnPath: "Ruta",
    columnProblem: "Problema",
    columnErrors: "Errores",
    columnLastSeen: "Visto por última vez",

    status: "Estado",
    filterByStatus: "Filtrar por código de estado",
    anyStatus: "Todos",
    totalUrls: (count: number) => (count === 1 ? "1 URL" : `${count} URL`),
    empty: "No se han notificado errores en este periodo.",

    editTitle: (url: string) => `Editar ${url}`,
    showLinksAria: (path: string) => `Mostrar qué enlaza a ${path}`,
    hideLinksAria: (path: string) => `Ocultar qué enlaza a ${path}`,
    showLinksTitle: "Mostrar qué enlaza aquí",
    hideLinksTitle: "Ocultar qué enlaza aquí",

    unpublished: "Sin publicar",
    unpublishedTitle: "La página existe, pero no está publicada",

    linkingTo: (path: string) => `Enlaces a <span class="path">${path}</span>`,
    noReferrers: (days: number) => `No se ha registrado ningún referente en los últimos ${days} días.`,
    referrerWindowNote: (retentionDays: number, rangeDays: number) =>
      `Los referentes proceden de los informes sin procesar, que se conservan ${retentionDays} días, ` +
      `menos que el periodo de ${rangeDays} días de arriba.`,
    referrerCount: (count: string) => `${count}x`,
    noReferrer: "Sin referente: una visita directa, un marcador o eliminado por una política de referente",

    otherPaths: "(otras rutas)",

    missingAssetsNote:
      "Los recursos que faltan (rutas de imágenes antiguas, un favicon, un script obsoleto) suelen ser " +
      "aquí la mayor parte del volumen, no las páginas. Ordena por ruta para localizarlos rápidamente.",
  },

  errorDashboardAlerts: {
    label: "Alertas de errores",

    alertHistory: "Historial de alertas",
    recomputeNow: "Recalcular ahora",
    recomputing: "Recalculando…",
    recomputedHeadline: "Recalculado",
    recomputedWithAlert: (aggregated: number, pruned: number) =>
      `Se agruparon ${aggregated} informe(s), se eliminaron ${pruned} fila(s) y se generó una alerta.`,
    recomputedNoAlert: (aggregated: number, pruned: number) =>
      `Se agruparon ${aggregated} informe(s) y se eliminaron ${pruned} fila(s). No se generó ninguna alerta nueva.`,

    noAlerts: "No se ha generado ninguna alerta. Nada ha parecido anómalo.",
    alertBody: (observed: string, median: string, score: string) =>
      `<span class="count">${observed}</span> errores en 24 h frente a los ` +
      `<span class="count">${median}</span> diarios habituales ` +
      `(<span class="count">${score}</span>x la variación normal de este sitio).`,
    alertEmailed: (count: number) =>
      count === 1 ? "Se avisó a 1 suscriptor por correo." : `Se avisó a ${count} suscriptores por correo.`,

    subscribers: "Suscriptores",
    noSubscribers: "No hay nadie suscrito. Los usuarios se suscriben con el interruptor de la pestaña Errores.",
    lastEmailed: "último correo",
    neverEmailed: "nunca avisado",

    settings: "Ajustes",
    emailNotConfigured: "El correo no está configurado",
    emailNotConfiguredNote:
      "Umbraco no tiene ajustes SMTP, así que las alertas se descartarían sin aviso. Configura " +
      "<code>Umbraco:CMS:Global:Smtp</code> con una dirección <code>From</code> y además un " +
      "<code>Host</code> o un <code>PickupDirectoryLocation</code>.",

    settingAlerting: "Alertas",
    settingCollectorPath: "Ruta del recolector",
    settingBaseline: "Periodo de referencia",
    settingTriggerScore: "Puntuación de activación",
    settingMinimumErrors: "Mínimo de errores",
    settingMinimumMultiple: "Múltiplo mínimo",
    settingCooldown: "Pausa entre alertas",
    settingRawRetention: "Conservación de datos sin procesar",
    settingRateLimit: "Límite de frecuencia del recolector",
    settingAcceptedHosts: "Hosts aceptados",
    settingSuccessSampling: "Muestreo de solicitudes correctas",

    on: "Activado",
    off: "Desactivado",
    baselineValue: (days: number, minimum: number) => `${days} días (mín. ${minimum})`,
    minimumMultipleValue: (ratio: string) => `${ratio}x lo habitual`,
    cooldownValue: (hours: number) => `${hours} horas`,
    rawRetentionValue: (days: number) => `${days} días`,
    rateLimitValue: (perMinute: number) => `${perMinute} envíos/min por IP`,
    requestHostOnly: "Solo el host de la solicitud",
    successSamplingValue: (percentage: string) => `${percentage} % de las solicitudes correctas`,
    successSamplingOff: "Desactivado: sin denominador de tráfico",

    thresholdNote:
      "Se genera una alerta cuando las últimas 24 horas superan a la vez todos los umbrales " +
      "anteriores. La puntuación es la distancia a la mediana de los días de referencia, medida en " +
      "desviaciones absolutas medianas, así que un sitio con un número de errores naturalmente " +
      "variable necesita un salto mayor que uno tranquilo.",
    noDomainsNote:
      "No hay dominios de Umbraco configurados, así que el recolector solo puede comparar un informe " +
      "con la propia cabecera <code>Host</code> de la solicitud, que aporta quien llama. Configura un " +
      "dominio en Umbraco o indica nombres de host en <code>ErrorDashboard:AllowedHosts</code> para " +
      "cerrar esa brecha.",
  },
};

export default es satisfies UmbLocalizationDictionary;
