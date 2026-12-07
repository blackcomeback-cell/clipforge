"use client";

import { useEffect } from "react";
import { useSettingsStore } from "@/lib/stores/settings-store";
import { useLocale } from "@/lib/i18n";
import { detectBrowserLocale } from "@/lib/i18n/config";

/** Detect the preferred UI language once and keep the document language accessible. */
export function LocaleInitializer() {
  const locale = useLocale();

  useEffect(() => {
    const { localeSource, applyAutoLocale } = useSettingsStore.getState();
    if (localeSource !== "user") applyAutoLocale(detectBrowserLocale());
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale === "zh" ? "zh-CN" : locale === "vi" ? "vi-VN" : "en";
    }
  }, [locale]);

  return null;
}
