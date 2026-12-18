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
    <div className="-h-100vh">
      <div
        className="-font-logo -fs-logo"
        style={{
          position: "absolute",
          top: "calc(20% - 36px)",
          left: "calc(50% - 36px)",
        }}
      >
        {t("title")}
      </div>

      <div
        style={{
          position: "absolute",
          top: "calc(30% - 30px)",
          left: "calc(50% - 30px)",
        }}
      >
        <Icon icon="die" alt="So24 Logo" height="60px" width="60px" />
      </div>
      <div
        style={{
          position: "absolute",
          top: "calc(60% - 67px)",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            width: "109px",
            margin: "0 auto",
          }}
        >
          <Button
            variant="normal"
            color="gradient"
            borderOnly
            onClick={() => newGame(40)}
          >
            <Text color="text" size="m" weight="regular">
              {t("tactical")}
            </Text>
          </Button>
          <Button
            variant="normal"
            color="gradient"
            borderOnly
            onClick={() => newGame(30)}
          >
            <Text color="text" size="m" weight="regular">
              {t("standard")}
            </Text>
          </Button>
          <Button
            variant="normal"
            color="gradient"
            borderOnly
            onClick={() => newGame(20)}
          >
            <Text color="text" size="m" weight="regular">
              {t("frenetic")}
            </Text>
          </Button>
        </div>
      </div>
      <Background />
    </div>
  );
};
