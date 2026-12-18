type Listener = () => void;

interface Listeners {
  players: Listener[];
  currentPlayer: Listener[];
  screen: Listener[];
  countdown: Listener[];
}

type ListenerKeys = keyof Listeners;

const listeners: Listeners = {
  players: [],
  currentPlayer: [],
  screen: [],
  countdown: [],
};

type Screen =
  | "landing"
  | "starting"
  | "game"
  | "overtime"
  | "stopped"
  | "ending";

type Player = "player1" | "player2";

type CountdownType = "starting" | "game";

export type TimerAmount = 40 | 30 | 20;

const maxTurns = 24 as const;

// How long the ticking plays before the time is up, per mode
const tickingSeconds: Record<TimerAmount, number> = {
  40: 8, // Tactical
  30: 5, // Standard
  20: 5, // Frenetic
};

interface PlayerState {
  points: number;
  turn: number;
  penalty: number;
  pointHistory: number[];
  noDice: boolean;
  endTurn: number; // last turn the opponent can play without a penalty
}

interface CountdownState {
  type: CountdownType;
  startingValue: 3 | TimerAmount;
  value: number;
  valueMs: number;
  progress: number;
  paused: boolean;
}

interface GameState {
  player1: PlayerState;
  player2: PlayerState;
  screen: Screen;
  currentPlayer: Player;
  countdown: CountdownState;
  timerAmount: TimerAmount;
  // endTurn of the waiting player when the current turn started, 0 if they still had dice
  waitingPlayerEndTurn: number;
}

interface PointsAndWinnerPlayer {
  totalPoints: number;
  penalty: number;
  points: number;
}

interface PointsAndWinner {
  player1: PointsAndWinnerPlayer;
  player2: PointsAndWinnerPlayer;
  winner: Player | "tie";
}

function createPlayerState(turn: 0 | 1): PlayerState {
  return {
    points: 0,
    turn,
    penalty: 0,
    pointHistory: [],
    noDice: false,
    endTurn: 0,
  };
}

function createCountdownState(
  type: CountdownType,
  paused: boolean,
  timeAmount: TimerAmount = 30
): CountdownState {
  const value = type === "starting" ? 3 : timeAmount;

  return {
    type,
    startingValue: value,
    value,
    valueMs: value * 1000,
    progress: 100,
    paused,
  };
}

const gameState: GameState = {
  player1: createPlayerState(1),
  player2: createPlayerState(0),
  screen: "landing",
  currentPlayer: "player1",
  countdown: createCountdownState("starting", true),
  timerAmount: 30,
  waitingPlayerEndTurn: 0,
};

let intervalId: ReturnType<typeof setInterval> | null = null;

const startAudio = new Audio("/so24/Start.mp3");
const tictocAudio = new Audio("/so24/Tictoc.mp3");

export const gameStateStore = {
  setTimerAmount(timerAmount: TimerAmount) {
    gameState.timerAmount = timerAmount;
  },
  startTimer() {
    if (intervalId !== null) {
      console.error("Timer already started");

      return;
    }

    gameState.countdown.paused = false;

    intervalId = setInterval(() => {
      gameState.countdown.valueMs -= 100;
      gameState.countdown.value = Math.ceil(gameState.countdown.valueMs / 1000);
      if (
        gameState.screen !== "overtime" &&
        gameState.countdown.type !== "starting" &&
        gameState.countdown.value <= tickingSeconds[gameState.timerAmount] &&
        gameState.countdown.value > 0
      ) {
        tictocAudio.play().catch((error) => {
          console.error("Autoplay failed:", error);
        });
      }
      gameState.countdown.progress =
        (gameState.countdown.valueMs * 100) /
        (gameState.countdown.startingValue * 1000);

      if (gameState.countdown.valueMs === 0) {
        gameState.countdown.paused = true;

        if (gameState.countdown.type === "starting") {
          gameState.screen = "game";
          gameState.countdown = createCountdownState(
            "game",
            false,
            gameState.timerAmount
          );
          emitChange("screen", "screen");

          return;
        }

        stopTicking();
        gameState.screen = "overtime";
        // FIXED: remove bug of -1 for timeout penalty
        // gameState[gameState.currentPlayer].penalty += 1;
        gameState[gameState.currentPlayer] = {
          ...gameState[gameState.currentPlayer],
        };
        emitChange("screen", "players");
      }

      gameState.countdown = { ...gameState.countdown };
      emitChange("countdown");
    }, 100);
  },
  pauseTimer() {
    if (intervalId === null) {
      return;
    }
    tictocAudio.pause();

    gameState.countdown.paused = true;
    clearInterval(intervalId);
    intervalId = null;
    gameState.countdown = { ...gameState.countdown };
    emitChange("countdown");
  },
  startPreGameCountdown() {
    gameStateStore.startTimer();

    startAudio.play().catch((error) => {
      console.error("Autoplay failed:", error);
    });
  },
  pausePreGameCountdown() {
    gameStateStore.pauseTimer();
    startAudio.pause();
  },
  resumePreGameCountdown() {
    gameStateStore.startTimer();
    startAudio.play().catch((error) => {
      console.error("Autoplay failed:", error);
    });
  },
  stopGame() {
    gameStateStore.pauseTimer();
    gameState.screen = "stopped";
    emitChange("screen");
  },
  resumeGame() {
    gameStateStore.startTimer();
    gameState.screen = "game";
    emitChange("screen");
  },
  newGame(timerAmount: TimerAmount) {
    gameState.player1 = createPlayerState(1);
    gameState.player2 = createPlayerState(0);
    gameState.waitingPlayerEndTurn = 0;
    gameStateStore.pauseTimer();
    stopTicking();
    gameState.timerAmount = timerAmount;
    gameState.countdown = createCountdownState("starting", true, timerAmount);
    gameState.screen = "starting";
    gameState.currentPlayer = "player1";
    emitChange("countdown", "players", "screen", "currentPlayer");
  },
  // New game with the same mode
  restartGame() {
    gameStateStore.newGame(gameState.timerAmount);
  },
  nextTurn() {
    stopTicking();
    gameState[gameState.currentPlayer].pointHistory = [];

    if (oppositePlayerHasDie(gameState.currentPlayer)) {
      gameState.currentPlayer = getOppositePlayer(gameState.currentPlayer);
    }

    gameState.waitingPlayerEndTurn =
      gameState[getOppositePlayer(gameState.currentPlayer)].endTurn;

    const previousCountdownPauseState = gameState.countdown.paused;

    gameState.countdown = createCountdownState(
      "game",
      false,
      gameState.timerAmount
    );
    gameState.screen = "game";

    if (gameState[gameState.currentPlayer].turn <= maxTurns) {
      // FIXED: infinity loop on turn 24
      if (gameState[gameState.currentPlayer].turn === maxTurns) {
        gameStateStore.endGame();

        return;
      }

      gameState[gameState.currentPlayer].turn++;
    }

    gameState[gameState.currentPlayer] = {
      ...gameState[gameState.currentPlayer],
    };

    if (previousCountdownPauseState) {
      gameStateStore.startTimer();
    }

    emitChange("countdown", "players", "currentPlayer", "screen");
  },
  addPoints(player: Player, points: number) {
    gameState[player].points += points;
    gameState[player].pointHistory = [
      ...gameState[player].pointHistory,
      points,
    ];
    gameState[player] = { ...gameState[player] };

    emitChange("players");
  },
  undoPoints(player: Player) {
    const lastPointEntry = gameState[player].pointHistory.pop();

    if (!lastPointEntry) {
      return;
    }

    gameState[player].points -= lastPointEntry;
    gameState[player].pointHistory = [...gameState[player].pointHistory];

    gameState[player] = { ...gameState[player] };
    emitChange("players");
  },
  addPenalty(player: Player, penalty: number) {
    gameState[player].penalty += penalty;
    gameState[player] = { ...gameState[player] };
    emitChange("players");
  },
  toggleNoDice(player: Player) {
    gameState[player].noDice = !gameState[player].noDice;
    gameState[player].endTurn = gameState[player].noDice
      ? getEndTurn(player)
      : 0;

    if (gameState.player1.noDice && gameState.player2.noDice) {
      gameStateStore.endGame();

      return;
    }

    gameState[player] = { ...gameState[player] };
    emitChange("players");
  },
  endGame() {
    if (gameState.player1.endTurn === 0) {
      gameState.player1.endTurn = gameState.player1.turn;
    }

    if (gameState.player2.endTurn === 0) {
      gameState.player2.endTurn = gameState.player2.turn;
    }

    gameStateStore.pauseTimer();
    stopTicking();
    gameState.screen = "ending";
    emitChange("screen");
  },
  goLanding() {
    if (gameState.player1.endTurn === 0) {
      gameState.player1.endTurn = gameState.player1.turn;
    }

    if (gameState.player2.endTurn === 0) {
      gameState.player2.endTurn = gameState.player2.turn;
    }

    gameStateStore.pauseTimer();
    stopTicking();
    gameState.screen = "landing";
    emitChange("screen");
  },
  createSubscriber(...listenerKeys: ListenerKeys[]) {
    return (listener: Listener) => {
      const unsubscribeFns: (() => void)[] = [];

      for (const listenerKey of listenerKeys) {
        unsubscribeFns.push(this.subscribe(listenerKey, listener));
      }

      return () => unsubscribeFns.forEach((fn) => fn());
    };
  },
  calculateWinnerAndPoints(): PointsAndWinner {
    const player1Penalty =
      gameState.player1.penalty +
      getPlayerTurnPenalty(gameState.player2, gameState.player1);
    const player2Penalty =
      gameState.player2.penalty +
      getPlayerTurnPenalty(gameState.player1, gameState.player2);
    const player1AdjustedPoints = gameState.player1.points - player1Penalty;
    const player2AdjustedPoints = gameState.player2.points - player2Penalty;

    return {
      player1: {
        points: gameState.player1.points,
        penalty: player1Penalty,
        totalPoints: player1AdjustedPoints,
      },
      player2: {
        points: gameState.player2.points,
        penalty: player2Penalty,
        totalPoints: player2AdjustedPoints,
      },
      winner: getWinner(player1AdjustedPoints, player2AdjustedPoints),
    };
  },
  subscribe(listenerKey: ListenerKeys, listener: Listener) {
    listeners[listenerKey] = [...listeners[listenerKey], listener];

    return () => {
      listeners[listenerKey] = listeners[listenerKey].filter(
        (l) => l !== listener
      );
    };
  },
  getStateSnapshot(): GameState {
    return gameState;
  },
};

function emitChange(...listenerKeys: ListenerKeys[]) {
  for (const listenerKey of listenerKeys) {
    for (const listener of listeners[listenerKey]) {
      listener();
    }
  }
}

function stopTicking() {
  tictocAudio.pause();
  tictocAudio.currentTime = 0;
}

function getWinner(
  player1Points: number,
  player2Points: number
): PointsAndWinner["winner"] {
  if (player1Points === player2Points) {
    return "tie";
  }

  return player1Points > player2Points ? "player1" : "player2";
}

// The last turn the opponent can play without a penalty once this player is out of dice.
function getEndTurn(player: Player): number {
  const isWaiting = player !== gameState.currentPlayer;

  // They were already out when this turn started: undoing and tapping again changes nothing.
  if (isWaiting && gameState.waitingPlayerEndTurn > 0) {
    return gameState.waitingPlayerEndTurn;
  }

  // Player 1 plays each turn first, so during Player 1's turn 15 Player 2 has only played 14.
  // Player 1's turn started normally, so it is not an extra one.
  if (isWaiting && player === "player2") {
    return gameState.player2.turn + 1;
  }

  return gameState[player].turn;
}

function getPlayerTurnPenalty(a: PlayerState, b: PlayerState) {
  if (a.endTurn === 0 || b.turn <= a.endTurn) {
    return 0;
  }

  return (b.turn - a.endTurn) * 2 - 1;
}

function oppositePlayerHasDie(currentPlayer: Player): boolean {
  return !gameState[getOppositePlayer(currentPlayer)].noDice;
}

function getOppositePlayer(player: Player): Player {
  return player === "player1" ? "player2" : "player1";
}
