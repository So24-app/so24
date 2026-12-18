import React from "react";
import { useTranslation } from "react-i18next";
import { Background } from "@Components/Background/Background";
import { Button } from "@Components/Button/Button";
import { Text } from "@Components/Text/Text";
import { Icon } from "@Components/Icon/Icon";
import { useGameStateContext } from "@Hooks/useGameStateContext";

export const LandingScreen: React.FC = () => {
  const { t } = useTranslation();
  const { newGame } = useGameStateContext();

  return (
    <div className="screen _centered" style={{ gap: "64px" }}>
      <div className="-df -dcol -a-ctr" style={{ gap: "16px" }}>
        <div className="-font-logo -fs-logo">{t("title")}</div>
        <Icon icon="die" alt="So24 Logo" height="60px" width="60px" />
      </div>

      <div className="button-stack">
        <Button variant="gradient" onClick={() => newGame(40)}>
          <Text variant="body">{t("tactical")}</Text>
        </Button>
        <Button variant="gradient" onClick={() => newGame(30)}>
          <Text variant="body">{t("standard")}</Text>
        </Button>
        <Button variant="gradient" onClick={() => newGame(20)}>
          <Text variant="body">{t("frenetic")}</Text>
        </Button>
      </div>
      <Background />
    </div>
  );
};
