/** Locale configuration: Chinese remains the default, with English and Vietnamese available. */
export const LOCALES = ["zh", "en", "vi"] as const;
export type Locale = (typeof LOCALES)[number];

/** Default locale for new installations. */
export const DEFAULT_LOCALE: Locale = "zh";

/** Labels shown in the language switcher. */
export const LOCALE_LABELS: Record<Locale, string> = {
  zh: "中文",
  en: "English",
  vi: "Tiếng Việt",
};

/** Message entries for one namespace. Vietnamese may fall back to English for untranslated keys. */
export interface NamespaceMessages {
  zh: Record<string, string>;
  en: Record<string, string>;
  vi?: Record<string, string>;
}

/** Detect a supported UI locale from browser preferences. */
export function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return DEFAULT_LOCALE;
  const langs = (navigator.languages && navigator.languages.length
    ? navigator.languages
    : [navigator.language]) as string[];
  for (const language of langs) {
    const normalized = language?.toLowerCase();
    if (!normalized) continue;
    if (normalized.startsWith("zh")) return "zh";
    if (normalized === "vi" || normalized.startsWith("vi-") || normalized.startsWith("vi_")) return "vi";
    return "en";
  }
  return DEFAULT_LOCALE;
}
