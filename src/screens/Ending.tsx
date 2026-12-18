import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Background } from "@Components/Background/Background";
import { Button } from "@Components/Button/Button";
import { Text } from "@Components/Text/Text";
import { useGameStateContext } from "@Hooks/useGameStateContext";
import { ScoreBoard } from "@Components/ScoreBoard/ScoreBoard";

export const EndingScreen: React.FC = () => {
  const { t } = useTranslation();
  const { calculateWinnerAndPoints, goLanding, restartGame } = useGameStateContext();

  const { player1, player2, winner } = calculateWinnerAndPoints();

  useEffect(() => {
    const audio = new Audio("/so24/Winner.mp3");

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
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "32px",
          height: "100%",
        }}
      >
        <Text variant="title">
          {winner === "tie" ? t("tie") : t("winner")}
        </Text>

        {winner !== "tie" && (
          <Button variant="diamond" player={winner} disabled>
            <Text variant="body">
              {t("player", { player: winner === "player1" ? 1 : 2 })}
            </Text>
          </Button>
        )}

        <ScoreBoard player1={player1} player2={player2} />

        <div style={{ display: "flex", gap: "16px", marginTop: "30px" }}>
          <Button variant="filled" onClick={() => restartGame()}>
            <Text variant="body">{t("restart")}</Text>
          </Button>
          <Button variant="secondary" onClick={() => goLanding()}>
            <Text variant="body">{t("newGame")}</Text>
          </Button>
        </div>
      </div>
      <Background />
    </div>
  );
};
