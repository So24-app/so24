import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@Components/Button/Button";
import { NoDiceButton } from "@Components/NoDiceButton/NoDiceButton";
import { Text } from "@Components/Text/Text";
import { TotalPoints } from "@Components/TotalPoints/TotalPoints";
import {
  useGameStateCurrentPlayer,
  useGameStatePlayer1,
  useGameStatePlayer2,
  useGameStateCurrentPlayerTurn,
} from "@Hooks/useGameStateStore";
import { useGameStateContext } from "@Hooks/useGameStateContext";
import clsx from "clsx";

export const OvertimeScreen: React.FC = () => {
  const { t } = useTranslation();
  const currentPlayer = useGameStateCurrentPlayer();
  const currentPlayerTurn = useGameStateCurrentPlayerTurn();

  const { nextTurn, toggleNoDice } = useGameStateContext();
  const player1 = useGameStatePlayer1();
  const player2 = useGameStatePlayer2();

  useEffect(() => {
    const audio = new Audio("/so24/Overtime.mp3");

    audio.play().catch((error) => {
      console.error("Autoplay failed:", error);
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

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
              onClick={() => nextTurn()}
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
        style={{
          position: "relative",
          width: "100vw",
          height: "285px",
          marginBottom: currentPlayer === "player2" ? "95px" : "0px",
          marginTop: currentPlayer === "player1" ? "95px" : "0px",
        }}
        className={clsx(currentPlayer === "player2" && "-t-r180dg")}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "32px",
            padding: "0px 16px",
          }}
        >
          <div
            style={{
              //   position: "absolute",
              //   top: "0",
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
          <div>
            <Text variant="times-up">
              {t("timeIsUp")}
            </Text>
          </div>
          <div>
            <Text variant="body">
              {t("textOvertime")}
            </Text>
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
              onClick={() => nextTurn()}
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
