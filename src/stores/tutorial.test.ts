import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Loads the store again, like opening the app again
async function openApp() {
  vi.resetModules();

  return (await import("./tutorial")).tutorialStore;
}

function fakeStorage() {
  const items = new Map<string, string>();

  return {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => items.set(key, value),
  };
}

describe("skip tutorial", () => {
  beforeEach(() => vi.stubGlobal("localStorage", fakeStorage()));
  afterEach(() => vi.unstubAllGlobals());

  it("is off the first time the app is used", async () => {
    expect((await openApp()).isSkipped()).toBe(false);
  });

  it("is remembered when the app is opened again, on and off", async () => {
    (await openApp()).setSkipped(true);
    expect((await openApp()).isSkipped()).toBe(true);

    (await openApp()).setSkipped(false);
    expect((await openApp()).isSkipped()).toBe(false);
  });

  it("still works when the browser blocks storage", async () => {
    const blocked = () => {
      throw new Error("blocked");
    };

    vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked });

    const store = await openApp();

    expect(store.isSkipped()).toBe(false);
    store.setSkipped(true);
    expect(store.isSkipped()).toBe(true);
  });
});
