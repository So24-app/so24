import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@Components/Button/Button";
import { NoDiceButton } from "@Components/NoDiceButton/NoDiceButton";
import { Text } from "@Components/Text/Text";
import { TotalPoints } from "@Components/TotalPoints/TotalPoints";
import { PointHistory } from "@Components/PointHistory/PointHistory";
import { Icon } from "@Components/Icon/Icon";
import {
  useGameStateCurrentPlayer,
  useGameStatePlayer1,
  useGameStatePlayer2,
  useGameStateCurrentPlayerTurn,
  useGameStateCountdown,
} from "@Hooks/useGameStateStore";
import { useGameStateContext } from "@Hooks/useGameStateContext";
import clsx from "clsx";

export const GameScreen: React.FC = () => {
  const { t } = useTranslation();
  const currentPlayer = useGameStateCurrentPlayer();
  const currentPlayerTurn = useGameStateCurrentPlayerTurn();
  const { addPoints, undoPoints, stopGame, nextTurn, toggleNoDice } =
    useGameStateContext();
  const { value: seconds } = useGameStateCountdown();
  const player1 = useGameStatePlayer1();
  const player2 = useGameStatePlayer2();
  const { pointHistory } = currentPlayer === "player1" ? player1 : player2;

  const passAudioRef = useRef<HTMLAudioElement | null>(null);

  if (!passAudioRef.current) {
    passAudioRef.current = new Audio("/so24/Pass.m4a");

    passAudioRef.current.preload = "auto";
  }

  const handlePass = () => {
    if (passAudioRef.current) {
      // Reset the audio to the beginning in case it was already playing
      passAudioRef.current.currentTime = 0;
      passAudioRef.current.play().catch((error) => {
        console.error("Autoplay failed:", error);
      });
    }
    nextTurn();
  };

  return (
    <div className="-h-100vh">
      <div
        style={{
          width: "288px",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
          margin: "8px auto",
        }}
      >
        <NoDiceButton
          player="player2"
          on={player2.noDice}
          onClick={() => toggleNoDice("player2")}
          flipped
        />
        {currentPlayer == "player2" && (
          <div style={{ marginTop: "20px" }}>
            <Button
              variant="diamond"
              player={currentPlayer}
              onClick={() => handlePass()}
              flipped
            >
              <Text variant="action">{t("pass")}</Text>
            </Button>
          </div>
        )}
        <div className="-t-r180dg">
          <TotalPoints points={player2.points} player="player2" />
        </div>
      </div>
      <div
        style={{ position: "relative", width: "100vw", height: "calc(100vh - 200px)" }}
        className={clsx(currentPlayer === "player2" && "-t-r180dg")}
      >
        <div>
          <div
            style={{
              position: "absolute",
              top: "0",
              alignItems: "center",
              justifyContent: "center",
              display: "flex",
              flexDirection: "row",
              width: "100vw",
              zIndex: "-1", // this is required because of width
            }}
          >
            <Text variant="turn-label" color="grey">
              {t("turn")}{" "}
              <Text variant="turn-count">
                {currentPlayerTurn} / 24
              </Text>
            </Text>
          </div>
          <div
            style={{
              position: "absolute",
              top: "45px",
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            <Button
              variant="timer"
              player={currentPlayer}
              onClick={() => stopGame()}
            >
              <Icon icon="pause" alt="Pause" />
              <Text variant="timer">
                {seconds.toString()}
              </Text>
            </Button>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            top: "220px",
            justifyContent: "center",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            width: "100vw",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "45%",
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
            }}
          >
            <PointHistory pointHistory={pointHistory} />
            {pointHistory.length > 0 && (
              <Button variant="undo" onClick={() => undoPoints(currentPlayer)}>
                <Icon icon="annul" alt={t("undo")} />
              </Button>
            )}
          </div>
        </div>
        <div
          id="button-container"
          style={{
            position: "absolute",
            top: "calc(65% + 20px)",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              gap: "12px",
              padding: "0 16px",
            }}
          >
            {/** POINTS BUTTONS */}
            {Array.from({ length: 5 }, (_, i) => (
              <Button
                key={i}
                variant="points"
                player={currentPlayer}
                onClick={() => addPoints(currentPlayer, i + 1)}
              >
                <Text variant="points">
                  {i + 1}
                </Text>
              </Button>
            ))}
          </div>
        </div>
      </div>
      <div
        style={{
          width: "288px",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-end",
          margin: "8px auto",
        }}
      >
        <NoDiceButton
          player="player1"
          on={player1.noDice}
          onClick={() => toggleNoDice("player1")}
        />
        {currentPlayer == "player1" && (
          <div style={{ marginBottom: "20px" }}>
            <Button
              variant="diamond"
              player={currentPlayer}
              onClick={() => handlePass()}
            >
              <Text variant="action">{t("pass")}</Text>
            </Button>
          </div>
        )}
        <TotalPoints points={player1.points} player="player1" />
      </div>
    </div>
  );
};
