import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@Components/Button/Button";
import { Text } from "@Components/Text/Text";
import { TotalPoints } from "@Components/TotalPoints/TotalPoints";
import { Icon } from "@Components/Icon/Icon";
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
            onClick={() => nextTurn()}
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
            <Text size="xxs" color="text" weight="regular">
              {t("turn")}{" "}
              <Text size="xs" color="text" weight="regular">
                {currentPlayerTurn} / 24
              </Text>
            </Text>
          </div>
          <div>
            <Text color="text" size="xxl" weight="regular">
              {t("timeIsUp")}
            </Text>
          </div>
          <div>
            <Text color="text" size="m" weight="regular">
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
            onClick={() => nextTurn()}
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
