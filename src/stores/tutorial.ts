import { readSetting, saveSetting } from "./storage";

// Whether the "Skip tutorial" box is ticked, remembered on this device
const storageKey = "so24-skip-tutorial";

let skipped = readSetting(storageKey) === "true";
let listeners: (() => void)[] = [];

export const tutorialStore = {
  isSkipped() {
    return skipped;
  },
  setSkipped(value: boolean) {
    skipped = value;
    saveSetting(storageKey, String(value));
    listeners.forEach((listener) => listener());
  },
  subscribe(listener: () => void) {
    listeners = [...listeners, listener];

    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },
};
