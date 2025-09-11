import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Background } from "@Components/Background/Background";
import { Button } from "@Components/Button/Button";
import { Text } from "@Components/Text/Text";
import { Icon } from "@Components/Icon/Icon";
import { useGameStateContext } from "@Hooks/useGameStateContext";
import { TotalPoints } from "@Components/TotalPoints/TotalPoints";

export const EndingScreen: React.FC = () => {
  const { t } = useTranslation();
  const { calculateWinnerAndPoints, goLanding } = useGameStateContext();

  const { player1, player2, winner } = calculateWinnerAndPoints(); // handle draw

  useEffect(() => {
    const audio = new Audio("/so24/Winner.mp3");

    audio.play().catch((error) => {
      // If autoplay is blocked, play on next user interaction
      console.error("Autoplay failed:", error);
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  return (
    <div className="-h-100v">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "32px",
          marginTop: "32px",
        }}
      >
        <Text color="text" size="xxl" weight="regular">
          {t("winner")}
        </Text>

        <Button variant="rotated" color={winner} disabled>
          <Text color="text" size="m" weight="regular">
            {t("player", { player: winner === "player1" ? 1 : 2 })}
          </Text>
        </Button>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "50px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              padding: "10px 0px",
              gap: "40px",
            }}
          >
            <TotalPoints points={player1.totalPoints} player="player1" />
            <Icon icon="die" alt="So24 Logo" height="41px" width="41px" />
            <TotalPoints points={player2.totalPoints} player="player2" />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              padding: "10px 20px",
            }}
          >
            <div>{player1.points}</div>
            <Text size="xs" color="text" weight="regular">
              {t("points")}
            </Text>
            <div>{player2.points}</div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              padding: "10px 15px",
            }}
          >
            <Text size="xs" color="penalty" weight="regular">
              - {player1.penalty}
            </Text>
            <Text size="xs" color="text" weight="regular">
              {t("penalty")}
            </Text>
            <Text size="xs" color="penalty" weight="regular">
              - {player2.penalty}
            </Text>
          </div>
        </div>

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
