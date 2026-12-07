import { describe, expect, it } from "vitest";
import { detectBrowserLocale, LOCALES, LOCALE_LABELS } from "@/lib/i18n/config";
import { messages } from "@/lib/i18n/messages";

describe("Vietnamese locale support", () => {
  it("keeps existing locales and adds Vietnamese", () => {
    expect(LOCALES).toEqual(["zh", "en", "vi"]);
    expect(LOCALE_LABELS.vi).toBe("Tiếng Việt");
    expect(messages.zh.common.back).toBe("返回");
    expect(messages.en.common.back).toBe("Back");
  });

  it("provides Vietnamese translations with English fallback for every namespace", () => {
    expect(messages.vi.common.back).toBe("Quay lại");
    expect(messages.vi.topic.heroTitle).toBe("Tạo video theo chủ đề");
    expect(messages.vi.settings.pageTitle).toBe("Cài đặt");
    expect(messages.vi.materials).toBeDefined();
    expect(messages.vi.common.navHome).toBe("Không gian làm việc");
  });

  it("maps browser Vietnamese preferences to vi", () => {
    const originalNavigator = globalThis.navigator;
    Object.defineProperty(globalThis, "navigator", {
      configurable: true,
      value: { languages: ["vi-VN"], language: "vi-VN" },
    });
    expect(detectBrowserLocale()).toBe("vi");
    Object.defineProperty(globalThis, "navigator", { configurable: true, value: originalNavigator });
  });
});
