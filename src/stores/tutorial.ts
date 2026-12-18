// Whether the "Skip tutorial" box is ticked, remembered on this device
const storageKey = "so24-skip-tutorial";

let skipped = read();
let listeners: (() => void)[] = [];

export const tutorialStore = {
  isSkipped() {
    return skipped;
  },
  setSkipped(value: boolean) {
    skipped = value;

    try {
      localStorage.setItem(storageKey, String(value));
    } catch {
      // Storage can be blocked in the browser: it is then remembered until the page closes
    }

    listeners.forEach((listener) => listener());
  },
  subscribe(listener: () => void) {
    listeners = [...listeners, listener];

    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },
};

function read(): boolean {
  try {
    return localStorage.getItem(storageKey) === "true";
  } catch {
    return false;
  }
}
