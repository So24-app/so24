import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@Components/Button/Button";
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
        <Button
          variant="dice"
          color="player2"
          className="-t-r180dg"
          onClick={() => toggleNoDice("player2")}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {player2.noDice ? (
              <Icon icon="die" alt={t("noDice")} width="16px" height="16px" />
            ) : (
              <Icon
                icon="dieDisabled"
                alt={t("noDice")}
                width="16px"
                height="16px"
              />
            )}
            <Text color="text" size="xxs" weight="regular">
              {player2.noDice ? t("haveDice") : t("noDice")}
            </Text>
          </div>
        </Button>
        {currentPlayer == "player2" && (
          <Button
            variant="rotated"
            color={currentPlayer}
            className="-t-r225dg"
            onClick={() => handlePass()}
            style={{ marginTop: "20px" }}
          >
            <Text color="text" size="m" weight="regular">
              {t("pass")}
            </Text>
          </Button>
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
            <Text size="xxs" color="text" weight="regular">
              {t("turn")}{" "}
              <Text size="xs" color="text" weight="regular">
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
              variant="rotated"
              color={currentPlayer}
              height="x-large"
              borderOnly
              onClick={() => stopGame()}
            >
              <Icon icon="pause" alt="Pause" />
              <Text color="text" size="xxl" weight="regular">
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
            <PointHistory
              pointHistory={
                currentPlayer === "player1"
                  ? player1.pointHistory
                  : player2.pointHistory
              }
            />
            {currentPlayer === "player1"
              ? player1.pointHistory.length > 0 && (
                  <Button
                    height="medium"
                    style={{ border: "none" }}
                    variant="normal"
                    color="transparent"
                    borderOnly
                    onClick={() => undoPoints(currentPlayer)}
                  >
                    <Icon icon="annul" alt="Annul" />
                  </Button>
                )
              : player2.pointHistory.length > 0 && (
                  <Button
                    height="medium"
                    style={{ border: "none" }}
                    variant="normal"
                    color="transparent"
                    borderOnly
                    onClick={() => undoPoints(currentPlayer)}
                  >
                    <Icon icon="annul" alt="Annul" />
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
              justifyContent: "space-around",
              width: "95%",
              margin: "0 auto",
            }}
          >
            {/** POINTS BUTTONS */}
            {Array.from({ length: 5 }, (_, i) => (
              <Button
                key={i}
                height="medium"
                style={{
                  width: "48px",
                  height: "48px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
                variant="normal"
                color={currentPlayer}
                borderOnly
                onClick={() => addPoints(currentPlayer, i + 1)}
              >
                <Text color="text" size="l" weight="regular">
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
        <Button
          variant="dice"
          color="player1"
          onClick={() => toggleNoDice("player1")}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {player1.noDice ? (
              <Icon icon="die" alt={t("noDice")} width="16px" height="16px" />
            ) : (
              <Icon
                icon="dieDisabled"
                alt={t("noDice")}
                width="16px"
                height="16px"
              />
            )}
            <Text color="text" size="xxs" weight="regular">
              {player1.noDice ? t("haveDice") : t("noDice")}
            </Text>
          </div>
        </Button>
        {currentPlayer == "player1" && (
          <Button
            variant="rotated"
            color={currentPlayer}
            onClick={() => handlePass()}
            style={{ marginBottom: "20px" }}
          >
            <Text color="text" size="m" weight="regular">
              {t("pass")}
            </Text>
          </Button>
        )}
        <TotalPoints points={player1.points} player="player1" />
      </div>
    </div>
  );
};
