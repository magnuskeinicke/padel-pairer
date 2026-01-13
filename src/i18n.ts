export type Locale = "en" | "da";

type TranslationKey =
  | "appName"
  | "generatedPairingsHeading"
  | "generatedPairingsDescription"
  | "backToPlayersButton"
  | "regenerateButton"
  | "courtLabel"
  | "playerPreferencesHeading"
  | "playerPreferencesDescription"
  | "generatePairingsButton"
  | "errorMissingFields"
  | "errorInvalidCount"
  | "errorPreferenceImbalance"
  | "add4PlayersButton"
  | "add1PlayerButton"
  | "delete4PlayersButton"
  | "playerNameLabel"
  | "courtSideLabel"
  | "chooseSideOption"
  | "sideLeft"
  | "sideRight"
  | "sideUnicorn"
  | "sideLeftLower"
  | "sideRightLower"
  | "removePlayerButton";

type TranslationTable = Record<TranslationKey, string>;

type Translations = Record<Locale, TranslationTable>;

type TemplateParams = Record<string, string | number>;

const translations: Translations = {
  en: {
    appName: "Padel Pairer",
    generatedPairingsHeading: "Generated pairings",
    generatedPairingsDescription:
      "Courts are ordered and players are positioned by side preference.",
    backToPlayersButton: "Back to players",
    regenerateButton: "Regenerate",
    courtLabel: "Court {number}",
    playerPreferencesHeading: "Player preferences",
    playerPreferencesDescription:
      "Keep the roster tidy and select each player's preferred side.",
    generatePairingsButton: "Generate pairings",
    errorMissingFields: "Fill in every player name and side before generating.",
    errorInvalidCount: "Player count must be a multiple of 4.",
    errorPreferenceImbalance:
      "Too many players prefer the {side} side to honor preferences.",
    add4PlayersButton: "Add 4 players",
    add1PlayerButton: "Add 1 player",
    delete4PlayersButton: "Delete 4 players",
    playerNameLabel: "Player name",
    courtSideLabel: "Court side",
    chooseSideOption: "Choose side",
    sideLeft: "Left Side",
    sideRight: "Right Side",
    sideUnicorn: "Unicorn",
    sideLeftLower: "left",
    sideRightLower: "right",
    removePlayerButton: "Remove player",
  },
  da: {
    appName: "Padel par generator",
    generatedPairingsHeading: "Genererede par",
    generatedPairingsDescription:
      "Banerne har numre og spillerne er positioneret efter præference for spilleside",
    backToPlayersButton: "Tilbage til spillere",
    regenerateButton: "Regenerer",
    courtLabel: "Bane {number}",
    playerPreferencesHeading: "Spiller præference",
    playerPreferencesDescription:
      "Hold orden i spillerne og vælg hver spillers foretrukne side",
    generatePairingsButton: "Generer par",
    errorMissingFields:
      "Giv hver spiller et navn og en sidepræference før du genererer",
    errorInvalidCount: "Mængden af spillere skal kunne deles i 4 uden rest",
    errorPreferenceImbalance:
      "Der er for mange spillere der vil spille i {side} side til at kunne respektere alles præferencer",
    add4PlayersButton: "Tilføj 4 spillere",
    add1PlayerButton: "Tilføj 1 spiller",
    delete4PlayersButton: "Slet 4 spillere",
    playerNameLabel: "Spillernavn",
    courtSideLabel: "Baneside",
    chooseSideOption: "Vælg side",
    sideLeft: "Venstre",
    sideRight: "Højre",
    sideUnicorn: "Unicorn",
    sideLeftLower: "venstre",
    sideRightLower: "højre",
    removePlayerButton: "Fjern spiller",
  },
};

const fallbackLocale: Locale = "en";

const getBrowserLocale = (): Locale => {
  if (typeof navigator === "undefined") {
    return fallbackLocale;
  }

  const language = navigator.language?.toLowerCase() ?? "";
  if (language.startsWith("da")) {
    return "da";
  }

  return fallbackLocale;
};

const currentLocale = getBrowserLocale();

const applyTemplate = (value: string, params?: TemplateParams) => {
  if (!params) {
    return value;
  }

  return value.replace(/\{(\w+)\}/g, (_, key) => {
    const replacement = params[key];
    return replacement === undefined ? "" : String(replacement);
  });
};

export const t = (key: TranslationKey, params?: TemplateParams, locale = currentLocale) => {
  const selected = translations[locale] ?? translations[fallbackLocale];
  const fallback = translations[fallbackLocale];
  const value = selected[key] || fallback[key] || "";

  return applyTemplate(value, params);
};

export { translations, fallbackLocale, currentLocale };
