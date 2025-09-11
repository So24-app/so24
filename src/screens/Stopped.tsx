import React from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@Components/Button/Button";
import { Text } from "@Components/Text/Text";

import { useGameStateContext } from "@Hooks/useGameStateContext";

import { Background } from "@Components/Background/Background";

export const StoppedScreen: React.FC = () => {
  const { t } = useTranslation();

  const { resumeGame, goLanding } = useGameStateContext();

  return (
    <div className="-df -dcol -j-spb -h-100vh" style={{ alignItems: "center" }}>
      <Button
        variant="rotated"
        color="player2"
        className="-t-r225dg"
        disabled
        style={{ marginTop: "20px" }}
      >
        <Text color="text" size="m" weight="regular">
          {t("player", { player: 2 })}
        </Text>
      </Button>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "stretch",
          width: "135px",
          gap: "16px",
        }}
      >
        <Button
          variant="normal"
          color="gradient"
          borderOnly
          onClick={() => resumeGame()}
        >
          <Text color="text" size="m" weight="regular">
            {t("continue")}
          </Text>
        </Button>
        <Button
          variant="normal"
          color="default"
          borderOnly
          onClick={() => goLanding()}
          style={{ padding: "none" }}
        >
          <Text color="text" size="m" weight="regular">
            {t("newGame")}
          </Text>
        </Button>
      </div>
      <Button
        variant="rotated"
        color="player1"
        disabled
        style={{ marginBottom: "20px" }}
      >
        <Text color="text" size="m" weight="regular">
          {t("player", { player: 1 })}
        </Text>
      </Button>
      <Background />
    </div>
  );
};
