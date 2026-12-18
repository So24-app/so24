import React from "react";
import { useTranslation } from "react-i18next";
import { Background } from "@Components/Background/Background";
import { Button } from "@Components/Button/Button";
import { Text } from "@Components/Text/Text";
import { Icon } from "@Components/Icon/Icon";
import { useGameStateContext } from "@Hooks/useGameStateContext";
import { useGameStateCountdown } from "@Hooks/useGameStateStore";

export const StartingScreen: React.FC = () => {
  const { progress, paused } = useGameStateCountdown();

  return progress === 100 && paused ? <PositionPhone /> : <Countdown />;
};

const PositionPhone: React.FC = () => {
  const { t } = useTranslation();
  const { startPreGameCountdown } = useGameStateContext();

  return (
    <div className="screen">
      <div className="diamond-space">
        <Button variant="diamond" player="player2" flipped disabled>
          <Text variant="body">{t("player", { player: 2 })}</Text>
        </Button>
      </div>
      <div className="screen-middle">
        <div className="screen-half">
          <div
            style={{
              maxWidth: "213px",
              paddingBottom: "28px",
              textAlign: "center",
            }}
          >
            <Text variant="instruction">{t("position")}</Text>
          </div>
        </div>
        <div className="diamond-space _timer">
          <Button variant="timer" onClick={() => startPreGameCountdown()}>
            <Icon icon="play" alt="Play" />
            <Text variant="start">{t("start")}</Text>
          </Button>
        </div>
        <div className="screen-half" />
      </div>
      <div className="diamond-space">
        <Button variant="diamond" player="player1" disabled>
          <Text variant="body">{t("player", { player: 1 })}</Text>
        </Button>
      </div>
      <Background />
    </div>
  );
};

const Countdown: React.FC = () => {
  const { pausePreGameCountdown, resumePreGameCountdown } =
    useGameStateContext();
  const { paused, value: seconds } = useGameStateCountdown();

  return (
    <div className="screen _centered">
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
      <Background />
    </div>
  );
};
