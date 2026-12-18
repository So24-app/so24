import React from "react";
import { useTranslation } from "react-i18next";
import { Text } from "@Components/Text/Text";
import { useGameStateCurrentPlayerTurn } from "@Hooks/useGameStateStore";

export const TurnCount: React.FC = () => {
  const { t } = useTranslation();
  const turn = useGameStateCurrentPlayerTurn();

  return (
    <div className="-df" style={{ alignItems: "flex-end", gap: "9px" }}>
      <Text variant="turn-label" color="grey">
        {t("turn")}
      </Text>
      <Text variant="turn-count">{turn} / 24</Text>
    </div>
  );
};
