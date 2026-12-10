import { describe, expect, it } from "vitest";
import { fromAcceptLanguage, parseLocale, pickLocale, plural } from "./locale";
import { formatInterval } from "./schedule";
import { en } from "@/i18n/en";
import { ru } from "@/i18n/ru";

describe("picking the interface language", () => {
  it("reads a tolerant locale value", () => {
    expect(parseLocale(" RU ")).toBe("ru");
    expect(parseLocale("ru-RU")).toBe("ru");
    expect(parseLocale("en_GB")).toBe("en");
    expect(parseLocale("de")).toBeNull();
    expect(parseLocale(undefined)).toBeNull();
  });

  it("takes the best-weighted supported language from Accept-Language", () => {
    expect(fromAcceptLanguage("de-DE,de;q=0.9,ru;q=0.8,en;q=0.7")).toBe("ru");
    expect(fromAcceptLanguage("en;q=0.5, ru;q=0.9")).toBe("ru");
    expect(fromAcceptLanguage("fr, ru;q=0")).toBeNull();
    expect(fromAcceptLanguage("")).toBeNull();
  });

  it("prefers the saved cookie, then the browser, then English", () => {
    expect(pickLocale("en", "ru")).toBe("en");
    expect(pickLocale(undefined, "ru-RU,ru;q=0.9")).toBe("ru");
    expect(pickLocale("xx", "ja")).toBe("en");
  });
});

describe("Russian plurals and units", () => {
  it("picks one / few / many", () => {
    const f = { one: "карточка", few: "карточки", many: "карточек", other: "карточек" };
    expect([1, 2, 5, 11, 21, 22, 25, 111].map((n) => plural("ru", n, f))).toEqual([
      "карточка", "карточки", "карточек", "карточек", "карточка", "карточки", "карточек", "карточек",
    ]);
    expect(ru.today.cards(3)).toBe("3 карточки");
    expect(en.today.cards(1)).toBe("1 card");
  });

  it("formats intervals in Russian with a non-breaking space", () => {
    expect(formatInterval(10 * 60_000, "ru")).toBe("10 мин");
    expect(formatInterval(3 * 86_400_000, "ru")).toBe("3 дн");
    expect(formatInterval(3 * 86_400_000)).toBe("3d");
  });
});
