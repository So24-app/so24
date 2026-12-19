import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enJSON from "./locale/en.json";
import itJSON from "./locale/it.json";
import { readSetting, saveSetting } from "@Stores/storage";

const storageKey = "so24-language";

export type Language = "en" | "it";

i18n.on("languageChanged", (language) => {
  document.documentElement.lang = language;
});

i18n.use(initReactI18next).init({
  resources: { en: enJSON, it: itJSON },
  lng: readSetting(storageKey) === "it" ? "it" : "en",
  fallbackLng: "en",
});

export function setLanguage(language: Language) {
  saveSetting(storageKey, language);
  i18n.changeLanguage(language);
}

export { i18n };
