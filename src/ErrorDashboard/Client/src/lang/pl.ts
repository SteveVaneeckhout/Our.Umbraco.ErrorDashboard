/**
 * Language Alias: pl
 * Language Int Name: Polish
 * Language Local Name: Polski
 * Language Culture: pl
 *
 * Typed as `Translation<ErrorDashboardLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 *
 * Polish has three plural forms - 1 błąd, 2-4 błędy (but 12-14 błędów), 5 błędów - so the count
 * entries go through `plural` rather than a `count === 1` test. Where the number arrives already
 * formatted as a string, the sentence is built so that it does not need a plural at all.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { ErrorDashboardLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const rules = new Intl.PluralRules("pl");
const plural = (count: number, one: string, few: string, many: string) => {
  switch (rules.select(count)) {
    case "one":
      return one;
    case "few":
      return few;
    default:
      return many;
  }
};

const pl: Translation<ErrorDashboardLocalizations> = {
  errorDashboardShared: {
    coverageNote:
      "Zgłaszane przez przeglądarki odwiedzających za pomocą Network Error Logging, które obsługują " +
      "tylko przeglądarki oparte na Chromium. Firefox, Safari i ruch spoza przeglądarek nie są " +
      "uwzględnione, więc rzeczywiste liczby są wyższe.",
    aboutTheseNumbers: "O tych liczbach",

    period: "Okres",
    lastDays: (days: number) => `Ostatnie ${days} dni`,
    host: "Host",
    filterByHost: "Filtruj według hosta",
    allHosts: "Wszystkie hosty",

    noDataForPeriod: "Brak danych dla tego okresu.",
    chartAriaLabel: "Błędy dziennie w wybranym okresie",
    chartTooltip: (day: string, count: number) =>
      plural(count, `${day}: 1 błąd`, `${day}: ${count} błędy`, `${day}: ${count} błędów`),
    chartPeak: (peak: string) => `szczyt ${peak}/dzień`,

    errorTypeDns: "DNS",
    errorTypeConnection: "Połączenie",
    errorTypeCertificate: "Certyfikat",
    errorTypeHttpError: "Błąd HTTP",
    errorTypeHttpProtocol: "Protokół HTTP",
  },

  errorDashboardOverview: {
    label: "Błędy",
    headline: "Błędy zgłoszone przez odwiedzających",

    emailMeAboutSpikes: "Powiadamiaj mnie e-mailem o skokach błędów",
    subscribedNoEmailHeadline: "Zapisano, ale poczta e-mail nie jest skonfigurowana",
    subscribedNoEmailMessage:
      "Umbraco nie ma konfiguracji SMTP, więc e-maile z alertami nie mogą zostać dostarczone. " +
      "Ustaw Umbraco:CMS:Global:Smtp (adres From oraz Host lub PickupDirectoryLocation).",
    alertsOnHeadline: "Alerty włączone",
    alertsOnMessage: "Otrzymasz e-mail, gdy odsetek błędów w tej witrynie będzie wyglądał nietypowo.",
    alertsOffHeadline: "Alerty wyłączone",
    alertsOffMessage: "Nie będziesz już otrzymywać alertów o błędach.",

    statLast24Hours: "Ostatnie 24 godziny",
    statErrorRate: "Szacowany odsetek błędów",
    statErrorRateHint: (requests: string) => `z ~${requests} żądań w próbce`,
    statNotYetCounted: "Jeszcze nie policzone",
    statNotYetCountedHint: "zliczane co godzinę",

    isThisUnusual: "Czy to nietypowe?",
    noAssessment: "Brak dostępnej oceny.",
    aboveNormal: "Powyżej normy",
    normal: "W normie",
    howJudged: (baselineDays: number) =>
      `Oceniane względem ${baselineDays} dni przed dzisiejszym, na podstawie mediany i jej odchylenia ` +
      "bezwzględnego - dzięki temu próg dopasowuje się do tego, jak bardzo ta konkretna witryna zwykle " +
      "się waha, a nie do stałej liczby błędów.",

    explanationInsufficientHistory: (days: string, required: string) =>
      `Historia z ${days} dni; przed jakąkolwiek oceną potrzeba ${required}.`,
    explanationBelowFloor: (observed: string, floor: string) =>
      `Liczba błędów (${observed}) jest poniżej progu minimalnego ${floor}.`,
    explanationBelowRatio: (observed: string, ratio: string, median: string) =>
      `${observed} to mniej niż ${ratio}x zwykłej wartości ${median}.`,
    explanationWithinSpread: (score: string, threshold: string) =>
      `Wynik ${score} mieści się w normalnym zakresie wahań tej witryny (próg ${threshold}).`,
    explanationAnomalous: (observed: string, median: string, score: string) =>
      `Liczba błędów: ${observed} wobec zwykłych ${median} - ${score}-krotność normalnych wahań tej ` +
      "witryny.",

    whatIsFailing: "Co nie działa",
    nothingReported: "W tym okresie nic nie zgłoszono.",

    notYetAggregated: "Jeszcze nie zagregowano",
    updatedAgo: (when: string) => `Zaktualizowano ${when}`,
  },

  errorDashboardPages: {
    label: "Strony z błędami",
    headline: "Adresy URL, na których odwiedzający napotykają błędy",
    description: "Najgorsze najpierw",

    columnPath: "Ścieżka",
    columnProblem: "Problem",
    columnErrors: "Błędy",
    columnLastSeen: "Ostatnio",

    status: "Status",
    filterByStatus: "Filtruj według kodu statusu",
    anyStatus: "Dowolny",
    totalUrls: (count: number) =>
      plural(count, "1 adres URL", `${count} adresy URL`, `${count} adresów URL`),
    empty: "W tym okresie nie zgłoszono błędów.",

    editTitle: (url: string) => `Edytuj ${url}`,
    showLinksAria: (path: string) => `Pokaż, co prowadzi do ${path}`,
    hideLinksAria: (path: string) => `Ukryj, co prowadzi do ${path}`,
    showLinksTitle: "Pokaż, co tu prowadzi",
    hideLinksTitle: "Ukryj, co tu prowadzi",

    unpublished: "Nieopublikowana",
    unpublishedTitle: "Strona istnieje, ale nie jest opublikowana",

    linkingTo: (path: string) => `Linki do <span class="path">${path}</span>`,
    noReferrers: (days: number) => `Brak stron odsyłających w ciągu ostatnich ${days} dni.`,
    referrerWindowNote: (retentionDays: number, rangeDays: number) =>
      `Strony odsyłające pochodzą z surowych zgłoszeń, przechowywanych przez ${retentionDays} dni — ` +
      `krócej niż powyższy okres ${rangeDays} dni.`,
    referrerCount: (count: string) => `${count}x`,
    noReferrer: "Brak strony odsyłającej — bezpośrednie wejście, zakładka albo usunięta przez politykę referrer",

    otherPaths: "(inne ścieżki)",

    missingAssetsNote:
      "Brakujące zasoby - stare ścieżki obrazów, favicon, nieaktualny skrypt - zwykle stanowią tu " +
      "większość, a nie strony. Posortuj według ścieżki, aby szybko je znaleźć.",
  },

  errorDashboardAlerts: {
    label: "Alerty o błędach",

    alertHistory: "Historia alertów",
    recomputeNow: "Przelicz teraz",
    recomputing: "Przeliczanie…",
    recomputedHeadline: "Przeliczono",
    recomputedWithAlert: (aggregated: number, pruned: number) =>
      `Zagregowane zgłoszenia: ${aggregated}; usunięte wiersze: ${pruned}. Zgłoszono alert.`,
    recomputedNoAlert: (aggregated: number, pruned: number) =>
      `Zagregowane zgłoszenia: ${aggregated}; usunięte wiersze: ${pruned}. Nie zgłoszono nowego alertu.`,

    noAlerts: "Nie zgłoszono żadnych alertów. Nic nie wyglądało nietypowo.",
    alertBody: (observed: string, median: string, score: string) =>
      `Błędy w 24 godz.: <span class="count">${observed}</span>, zwykle ` +
      `<span class="count">${median}</span> dziennie ` +
      `(<span class="count">${score}</span>x normalne wahania tej witryny).`,
    // "do" takes the genitive, which is the same for 2-4 and 5+.
    alertEmailed: (count: number) =>
      count === 1 ? "Wysłano e-mail do 1 subskrybenta." : `Wysłano e-mail do ${count} subskrybentów.`,

    subscribers: "Subskrybenci",
    noSubscribers: "Nikt nie subskrybuje. Użytkownicy zapisują się przełącznikiem na karcie Błędy.",
    lastEmailed: "ostatni e-mail",
    neverEmailed: "bez e-maila",

    settings: "Ustawienia",
    emailNotConfigured: "Poczta e-mail nie jest skonfigurowana",
    emailNotConfiguredNote:
      "Umbraco nie ma ustawień SMTP, więc alerty byłyby po cichu odrzucane. Ustaw " +
      "<code>Umbraco:CMS:Global:Smtp</code> z adresem <code>From</code> oraz " +
      "<code>Host</code> lub <code>PickupDirectoryLocation</code>.",

    settingAlerting: "Alerty",
    settingCollectorPath: "Ścieżka kolektora",
    settingBaseline: "Okres odniesienia",
    settingTriggerScore: "Próg wyniku",
    settingMinimumErrors: "Minimalna liczba błędów",
    settingMinimumMultiple: "Minimalna krotność",
    settingCooldown: "Przerwa między alertami",
    settingRawRetention: "Przechowywanie surowych danych",
    settingRateLimit: "Limit żądań kolektora",
    settingAcceptedHosts: "Akceptowane hosty",
    settingSuccessSampling: "Próbkowanie udanych żądań",

    on: "Włączone",
    off: "Wyłączone",
    baselineValue: (days: number, minimum: number) => `${days} dni (min. ${minimum})`,
    minimumMultipleValue: (ratio: string) => `${ratio}x zwykłej wartości`,
    cooldownValue: (hours: number) => `${hours} godz.`,
    rawRetentionValue: (days: number) => `${days} dni`,
    rateLimitValue: (perMinute: number) => `${perMinute} zgłoszeń/min na IP`,
    requestHostOnly: "Tylko host żądania",
    successSamplingValue: (percentage: string) => `${percentage}% udanych żądań`,
    successSamplingOff: "Wyłączone - brak mianownika ruchu",

    thresholdNote:
      "Alert jest zgłaszany, gdy ostatnie 24 godziny przekraczają jednocześnie wszystkie powyższe " +
      "progi. Wynik to odległość od mediany dni odniesienia, mierzona w medianowych odchyleniach " +
      "bezwzględnych, więc witryna o naturalnie zmiennej liczbie błędów potrzebuje większego skoku niż " +
      "spokojna.",
    noDomainsNote:
      "Nie skonfigurowano żadnych domen Umbraco, więc kolektor może porównać zgłoszenie tylko z " +
      "nagłówkiem <code>Host</code> samego żądania — który podaje wywołujący. Skonfiguruj domenę w " +
      "Umbraco lub wpisz nazwy hostów w <code>ErrorDashboard:AllowedHosts</code>, aby zamknąć tę lukę.",
  },
};

export default pl satisfies UmbLocalizationDictionary;
