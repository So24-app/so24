import { describe, expect, it } from "vitest";
import en from "./en.json";
import itJSON from "./it.json";

// Every text with its {{placeholders}}, so that a missing translation is noticed
function list(texts: object, path = ""): string[] {
  return Object.entries(texts)
    .flatMap(([key, value]) =>
      typeof value === "string"
        ? [`${path}${key} ${(value.match(/{{\w+}}/g) ?? []).join()}`]
        : list(value, `${path}${key}.`)
    )
    .sort();
}

describe("translations", () => {
  it("has the same texts in Italian as in English", () => {
    expect(list(itJSON)).toEqual(list(en));
  });
});
