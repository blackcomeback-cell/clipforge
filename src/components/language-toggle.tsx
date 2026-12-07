"use client";

import { LuLanguages } from "react-icons/lu";
import { useLocale, useSetLocale } from "@/lib/i18n";
import { LOCALES, LOCALE_LABELS } from "@/lib/i18n/config";

/** Cycles through supported languages and persists the selection in settings. */
export function LanguageToggle({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const setLocale = useSetLocale();
  const nextLocale = LOCALES[(LOCALES.indexOf(locale) + 1) % LOCALES.length];
  const toggle = () => setLocale(nextLocale);

  return (
    <button
      type="button"
      onClick={toggle}
      title={`Chuyển sang ${LOCALE_LABELS[nextLocale]}`}
      aria-label={`Chuyển ngôn ngữ sang ${LOCALE_LABELS[nextLocale]}`}
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors ${className}`}
    >
      <LuLanguages className="w-3.5 h-3.5" />
      <span>{LOCALE_LABELS[locale]}</span>
    </button>
  );
}
