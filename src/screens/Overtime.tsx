import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { PlayLayout } from "@Components/PlayLayout/PlayLayout";
import { Text } from "@Components/Text/Text";
import { TurnCount } from "@Components/TurnCount/TurnCount";
import { useGameStateContext } from "@Hooks/useGameStateContext";

export const OvertimeScreen: React.FC = () => {
  const { t } = useTranslation();
  const { nextTurn } = useGameStateContext();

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
    <PlayLayout onPass={() => nextTurn()}>
      <div className="-df -dcol -a-ctr" style={{ gap: "32px" }}>
        <TurnCount />
        <Text variant="times-up">{t("timeIsUp")}</Text>
        <Text variant="body">{t("textOvertime")}</Text>
      </div>
    </PlayLayout>
  );
};
