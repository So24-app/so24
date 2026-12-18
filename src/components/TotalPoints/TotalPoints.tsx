import React from "react";
import { useTranslation } from "react-i18next";
import { Player } from "@Types/types";
import { FlyingPoints } from "@Components/FlyingPoints/FlyingPoints";
import { Text } from "@Components/Text/Text";

interface TotalPointsProps {
  points: number;
  penalty: number;
  pointHistory: number[];
  player: Player;
}

export const TotalPoints: React.FC<TotalPointsProps> = ({
  points,
  penalty,
  pointHistory,
  player,
}) => {
  const { t } = useTranslation();

  return (
    <div className="total-points">
      <FlyingPoints pointHistory={pointHistory} player={player} />
      {penalty > 0 && (
        <div className="total-points-penalty">
          <Text variant="action" color="penalty">
            <span className="total-points-minus">-</span>
            {penalty}
          </Text>
        </div>
      )}
      <Text variant="score" color={points < 0 ? "penalty" : "text"}>
        {points}
      </Text>
      <Text variant="label" color={player}>
        {t("score")}
      </Text>
    </div>
  );
};
