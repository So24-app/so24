import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Background } from "@Components/Background/Background";
import { Button } from "@Components/Button/Button";
import { Text } from "@Components/Text/Text";
import { useGameStateContext } from "@Hooks/useGameStateContext";
import { ScoreBoard } from "@Components/ScoreBoard/ScoreBoard";

export const EndingScreen: React.FC = () => {
  const { t } = useTranslation();
  const { calculateWinnerAndPoints, goLanding } = useGameStateContext();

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
        <Text color="text" size="title" weight="semibold">
          {winner === "tie" ? t("tie") : t("winner")}
        </Text>

        {winner !== "tie" && (
          <Button variant="rotated" color={winner} disabled>
            <Text color="text" size="m" weight="regular">
              {t("player", { player: winner === "player1" ? 1 : 2 })}
            </Text>
          </Button>
        )}

        <ScoreBoard player1={player1} player2={player2} />

        <div style={{ marginTop: "30px" }}>
          <Button
            variant="normal"
            color="gradient"
            borderOnly
            onClick={() => goLanding()}
          >
            <Text color="text" size="xs" weight="regular">
              {t("newGame")}
            </Text>
          </Button>
        </div>
      </div>
      <Background />
    </div>
  );
};
