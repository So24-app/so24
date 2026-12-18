import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TimerAmount } from "./gameState";

class FakeAudio {
  static all: FakeAudio[] = [];
  currentTime = 0;
  playing = false;

  constructor(public src: string) {
    FakeAudio.all.push(this);
  }

  play() {
    this.playing = true;

    return Promise.resolve();
  }

  pause() {
    this.playing = false;
  }
}

let store: typeof import("./gameState").gameStateStore;

const state = () => store.getStateSnapshot();
const result = () => store.calculateWinnerAndPoints();
const ticking = () => FakeAudio.all.find((a) => a.src.includes("Tictoc"))!;

function startGame(timerAmount: TimerAmount = 30) {
  store.newGame(timerAmount);
  store.startPreGameCountdown();
  vi.advanceTimersByTime(3000);
}

/** Passes until it is the given player's given turn. */
function passUntil(player: "player1" | "player2", turn: number) {
  for (let i = 0; i < 100; i++) {
    if (state().currentPlayer === player && state()[player].turn === turn) {
      return;
    }
    store.nextTurn();
  }
  throw new Error(`Never reached ${player} turn ${turn}`);
}

const penalties = () => [result().player1.penalty, result().player2.penalty];

beforeEach(async () => {
  vi.useFakeTimers();
  vi.resetModules();
  FakeAudio.all = [];
  vi.stubGlobal("Audio", FakeAudio);
  store = (await import("./gameState")).gameStateStore;
  startGame();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("turn order", () => {
  it("alternates, with Player 1 first", () => {
    const order = Array.from({ length: 4 }, () => {
      const { currentPlayer } = state();
      const turn = `${currentPlayer}:${state()[currentPlayer].turn}`;
      store.nextTurn();

      return turn;
    });

    expect(order).toEqual(["player1:1", "player2:1", "player1:2", "player2:2"]);
  });

  it("lets the other player keep playing after no dice", () => {
    store.toggleNoDice("player1");
    store.nextTurn();
    store.nextTurn();

    expect(state().currentPlayer).toBe("player2");
    expect(state().player2.turn).toBe(2);
  });

  it("ends after both players finish turn 24, without penalties", () => {
    passUntil("player2", 24);
    expect(state().screen).toBe("game");
    store.nextTurn();

    expect(state().screen).toBe("ending");
    expect(penalties()).toEqual([0, 0]);
  });

  it("ends when the only player left finishes turn 24", () => {
    passUntil("player1", 20);
    store.toggleNoDice("player1");
    passUntil("player2", 24);
    store.nextTurn();

    expect(state().screen).toBe("ending");
    expect(penalties()).toEqual([0, 7]);
  });
});

describe("penalties", () => {
  it("has none when both run out in their own turn 15", () => {
    passUntil("player1", 15);
    store.toggleNoDice("player1");
    passUntil("player2", 15);
    store.toggleNoDice("player2");

    expect(state().screen).toBe("ending");
    expect(penalties()).toEqual([0, 0]);
  });

  it.each([
    ["player1", "player2"],
    ["player2", "player1"],
  ] as const)(
    "has none when both run out during Player 1's turn, %s first",
    (first, second) => {
      passUntil("player1", 2);
      store.toggleNoDice(first);
      store.toggleNoDice(second);

      expect(penalties()).toEqual([0, 0]);
    }
  );

  it("has none when both run out during Player 2's turn", () => {
    passUntil("player2", 2);
    store.toggleNoDice("player1");
    store.toggleNoDice("player2");

    expect(penalties()).toEqual([0, 0]);
  });

  it.each([
    [1, 1],
    [2, 3],
    [3, 5],
  ])("costs either player for %i extra turns: %i", (extra, penalty) => {
    passUntil("player1", 10);
    store.toggleNoDice("player1");
    passUntil("player2", 10 + extra);
    store.toggleNoDice("player2");
    expect(penalties()).toEqual([0, penalty]);

    startGame();
    passUntil("player2", 10);
    store.toggleNoDice("player2");
    passUntil("player1", 10 + extra);
    store.toggleNoDice("player1");
    expect(penalties()).toEqual([penalty, 0]);
  });

  it("counts from the next turn when Player 2 runs out during Player 1's turn", () => {
    passUntil("player1", 10);
    store.toggleNoDice("player2");
    passUntil("player1", 11);
    store.toggleNoDice("player1");

    expect(penalties()).toEqual([1, 0]);
  });

  it.each([
    ["player2", 10],
    ["player1", 10],
  ] as const)(
    "keeps the penalty if no dice is undone and tapped again (%s's turn)",
    (turnOwner, turn) => {
      passUntil(turnOwner, turn);
      store.toggleNoDice("player2");
      passUntil("player1", 12);
      store.toggleNoDice("player2");
      store.toggleNoDice("player2");
      store.toggleNoDice("player1");

      expect(penalties()).toEqual([3, 0]);
    }
  );

  it("does not carry over to a new game", () => {
    store.toggleNoDice("player2");
    passUntil("player1", 3);
    startGame();
    store.toggleNoDice("player2");
    store.toggleNoDice("player1");

    expect(penalties()).toEqual([0, 0]);
  });
});

describe("result", () => {
  it("adds and undoes points", () => {
    store.addPoints("player1", 5);
    store.addPoints("player1", 3);
    store.undoPoints("player1");

    expect(result().player1.points).toBe(5);
  });

  it("picks the higher score", () => {
    store.addPoints("player1", 5);
    expect(result().winner).toBe("player1");
    store.addPoints("player2", 6);
    expect(result().winner).toBe("player2");
  });

  it("is a tie when scores are equal after penalties", () => {
    store.addPoints("player1", 4);
    store.addPoints("player2", 5);
    store.toggleNoDice("player1");
    passUntil("player2", 2);
    store.toggleNoDice("player2");

    expect(result().winner).toBe("tie");
  });
});

describe("ticking", () => {
  it.each([
    [40, 8],
    [30, 5],
    [20, 5],
  ] as const)("with %i second turns, covers the last %i", (timer, seconds) => {
    startGame(timer);
    vi.advanceTimersByTime((timer - seconds) * 1000 - 100);
    expect(ticking().playing).toBe(false);
    vi.advanceTimersByTime(100);
    expect(ticking().playing).toBe(true);
    vi.advanceTimersByTime(seconds * 1000);
    expect(state().screen).toBe("overtime");
    expect(ticking().playing).toBe(false);
  });

  it("stops on pass and starts over next time", () => {
    vi.advanceTimersByTime(26000);
    ticking().currentTime = 1;
    store.nextTurn();

    expect(ticking()).toMatchObject({ playing: false, currentTime: 0 });
    vi.advanceTimersByTime(20000);
    expect(ticking().playing).toBe(false);
  });

  it("pauses and picks up where it left off, even in its first second", () => {
    vi.advanceTimersByTime(25100);
    ticking().currentTime = 0.1;
    store.stopGame();
    expect(ticking()).toMatchObject({ playing: false, currentTime: 0.1 });

    store.resumeGame();
    vi.advanceTimersByTime(100);
    expect(ticking()).toMatchObject({ playing: true, currentTime: 0.1 });
  });

  it("stops when the game ends", () => {
    vi.advanceTimersByTime(26000);
    store.toggleNoDice("player1");
    store.toggleNoDice("player2");

    expect(ticking()).toMatchObject({ playing: false, currentTime: 0 });
  });
});

describe("restart", () => {
  it("starts a fresh game in the same mode", () => {
    startGame(20);
    store.addPoints("player1", 5);
    passUntil("player2", 3);
    store.restartGame();

    expect(state().screen).toBe("starting");
    expect(state().timerAmount).toBe(20);
    expect(state().currentPlayer).toBe("player1");
    expect(state().player1).toMatchObject({ points: 0, turn: 1 });
    expect(state().player2).toMatchObject({ points: 0, turn: 0 });
  });
});
