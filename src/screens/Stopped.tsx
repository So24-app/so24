import React from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@Components/Button/Button";
import { Text } from "@Components/Text/Text";

import { useGameStateContext } from "@Hooks/useGameStateContext";

import { Background } from "@Components/Background/Background";

export const StoppedScreen: React.FC = () => {
  const { t } = useTranslation();

  const { resumeGame, goLanding, restartGame } = useGameStateContext();

  return (
    <div className="-df -dcol -j-spb -h-100vh" style={{ alignItems: "center" }}>
      <div style={{ marginTop: "20px" }}>
        <Button variant="diamond" player="player2" flipped disabled>
          <Text variant="body">{t("player", { player: 2 })}</Text>
        </Button>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "stretch",
          gap: "16px",
        }}
      >
        <Button variant="filled" onClick={() => resumeGame()}>
          <Text variant="body">{t("continue")}</Text>
        </Button>
        <Button variant="secondary" onClick={() => goLanding()}>
          <Text variant="body">{t("newGame")}</Text>
        </Button>
        <Button variant="tertiary" onClick={() => restartGame()}>
          <Text variant="body">{t("restart")}</Text>
        </Button>
      </div>
      <div style={{ marginBottom: "20px" }}>
        <Button variant="diamond" player="player1" disabled>
          <Text variant="body">{t("player", { player: 1 })}</Text>
        </Button>
      </div>
      <Background />
    </div>
  );
};
