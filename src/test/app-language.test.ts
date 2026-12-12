import { afterEach, describe, expect, it } from "vitest";
import { KIOSK_LANG_STORAGE_KEY, LANG_STORAGE_KEY, setAppLanguage } from "@/i18n";

describe("application language", () => {
  afterEach(() => {
    setAppLanguage("fr");
    window.localStorage.removeItem(LANG_STORAGE_KEY);
    window.localStorage.removeItem(KIOSK_LANG_STORAGE_KEY);
  });

  it("synchronizes the landing page and kiosk language, including Arabic direction", () => {
    setAppLanguage("ar");

    expect(window.localStorage.getItem(LANG_STORAGE_KEY)).toBe("ar");
    expect(window.localStorage.getItem(KIOSK_LANG_STORAGE_KEY)).toBe("ar");
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");
  });
});
