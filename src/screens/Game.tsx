import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@Components/Button/Button";
import { Text } from "@Components/Text/Text";
import { PlayLayout } from "@Components/PlayLayout/PlayLayout";
import { PointHistory } from "@Components/PointHistory/PointHistory";
import { TurnCount } from "@Components/TurnCount/TurnCount";
import { Icon } from "@Components/Icon/Icon";
import {
  useGameStateCurrentPlayer,
  useGameStatePlayer1,
  useGameStatePlayer2,
  useGameStateCountdown,
} from "@Hooks/useGameStateStore";
import { useGameStateContext } from "@Hooks/useGameStateContext";
import { playPointsSound } from "@Sounds/pointsSound";

export const GameScreen: React.FC = () => {
  const { t } = useTranslation();
  const currentPlayer = useGameStateCurrentPlayer();
  const { addPoints, undoPoints, stopGame, nextTurn } = useGameStateContext();
  const { value: seconds, startingValue, progress } = useGameStateCountdown();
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

  const handleAddPoints = (points: number) => {
    addPoints(currentPlayer, points);
    playPointsSound();
  };

  return (
    <PlayLayout onPass={handlePass}>
      <TurnCount />
      <div className="diamond-space _timer">
        <Button
          variant="timer"
          player={currentPlayer}
          timeLeft={progress}
          timeLeftInSteps={(seconds / startingValue) * 100}
          onClick={() => stopGame()}
        >
          <Icon icon="pause" alt={t("pause")} />
          <Text variant="timer">{seconds.toString()}</Text>
        </Button>
      </div>
      <div className="play-area">
        <div className="last-points">
          <PointHistory pointHistory={pointHistory} />
          {pointHistory.length > 0 && (
            <div className="last-points-undo">
              <Button variant="undo" onClick={() => undoPoints(currentPlayer)}>
                <Icon icon="annul" alt={t("undo")} />
              </Button>
            </div>
          )}
        </div>
        <div className="point-buttons">
          {Array.from({ length: 5 }, (_, i) => (
            <Button
              key={i}
              variant="points"
              player={currentPlayer}
              onClick={() => handleAddPoints(i + 1)}
            >
              <Text variant="points">{i + 1}</Text>
            </Button>
          ))}
        </div>
      </div>
    </PlayLayout>
  );
};
