import React from "react";
import { useTranslation } from "react-i18next";
import { Background } from "@Components/Background/Background";
import { Button } from "@Components/Button/Button";
import { Text } from "@Components/Text/Text";
import { Icon } from "@Components/Icon/Icon";
import { useGameStateContext } from "@Hooks/useGameStateContext";
import { useGameStateCountdown } from "@Hooks/useGameStateStore";

export const StartingScreen: React.FC = () => {
  const { t } = useTranslation();
  const {
    startPreGameCountdown,
    pausePreGameCountdown,
    resumePreGameCountdown,
  } = useGameStateContext();
  const { progress, paused, value: seconds } = useGameStateCountdown();

  return (
    <div className="-df -dcol -j-spb -h-100vh" style={{ alignItems: "center" }}>
      {progress === 100 && paused && (
        <div style={{ marginTop: "20px" }}>
          <Button variant="diamond" player="player2" flipped disabled>
            <Text variant="body">{t("player", { player: 2 })}</Text>
          </Button>
        </div>
      )}

      {progress === 100 && paused && (
        <div
          style={{
            top: "calc(27% - 12px)",
            position: "absolute",
            width: "80vw",
            textAlign: "center",
          }}
        >
          <Text variant="instruction">
            {t("position")}
          </Text>
        </div>
      )}
      {progress === 100 && paused && (
        <Button
          variant="timer"
          onClick={() => startPreGameCountdown()}
        >
          <Icon icon="play" alt="Play" />
          <Text variant="start">
            {t("start")}
          </Text>
        </Button>
      )}
      {(progress < 100 || !paused) && (
        <div style={{ margin: "auto 0" }}>
          <Button
            variant="timer"
            onClick={() =>
              paused ? resumePreGameCountdown() : pausePreGameCountdown()
            }
          >
            {paused ? (
              <Icon icon="play" alt="Play" />
            ) : (
              <Icon icon="pause" alt="Pause" />
            )}
            <Text variant="timer">{seconds.toString()}</Text>
          </Button>
        </div>
      )}

      {progress === 100 && paused && (
        <div style={{ marginBottom: "20px" }}>
          <Button variant="diamond" player="player1" disabled>
            <Text variant="body">{t("player", { player: 1 })}</Text>
          </Button>
        </div>
      )}

      <Background />
    </div>
  );
};
