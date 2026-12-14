/**
 * Every language this package ships.
 *
 * Adding one is this file plus a sibling dictionary - nothing else in the package changes. Umbraco
 * loads the entry whose culture matches the editor's backoffice language (regional first, then the
 * bare language), and always loads `en` alongside it as the per-key fallback.
 *
 * Each `js` import becomes its own chunk in the Vite build, so a language nobody selects is never
 * downloaded.
 */
export const manifests: Array<UmbExtensionManifest> = [
  {
    type: "localization",
    alias: "ErrorDashboard.Localization.En",
    name: "Error Dashboard English",
    meta: { culture: "en" },
    js: () => import("./en.js"),
  },
  {
    type: "localization",
    alias: "ErrorDashboard.Localization.Nl",
    name: "Error Dashboard Dutch",
    // The bare language, like core's own Dutch pack, so it loads for every Dutch backoffice language:
    // `nl`, `nl-NL` and `nl-BE` alike. Registered as `nl-nl`, it was skipped for a user on plain
    // `nl`, who then got English. Matching core's culture also keeps the language picker to one Dutch.
    meta: { culture: "nl" },
    js: () => import("./nl.js"),
  },
];
