import React from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@Components/Icon/Icon";
import { Text } from "@Components/Text/Text";
import { Player } from "@Types/types";

interface PlayerScore {
  points: number;
  penalty: number;
  totalPoints: number;
}

interface ScoreBoardProps {
  player1: PlayerScore;
  player2: PlayerScore;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ player1, player2 }) => {
  const { t } = useTranslation();

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "96px auto 96px",
        alignItems: "center",
        justifyItems: "center",
        gap: "20px 12px",
        marginTop: "50px",
      }}
    >
      <FinalScore points={player1.totalPoints} player="player1" />
      <Icon icon="die" alt="So24 Logo" height="41px" width="41px" />
      <FinalScore points={player2.totalPoints} player="player2" />

      <Score points={player1.points} />
      <Label>{t("score")}</Label>
      <Score points={player2.points} />

      <Penalty penalty={player1.penalty} />
      <Label>{t("penalty")}</Label>
      <Penalty penalty={player2.penalty} />
    </div>
  );
};

const Label: React.FC<React.PropsWithChildren> = ({ children }) => (
  <Text size="s" color="text" weight="regular">
    {children}
  </Text>
);

const FinalScore: React.FC<{ points: number; player: Player }> = ({
  points,
  player,
}) => {
  const { t } = useTranslation();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        textAlign: "center",
        whiteSpace: "nowrap",
      }}
    >
      <Text size="l" color={points < 0 ? "penalty" : "text"} weight="regular">
        {points}
      </Text>
      <Text size="m" color={player} weight="regular">
        {t("finalScore")}
      </Text>
    </div>
  );
};

const Score: React.FC<{ points: number }> = ({ points }) => (
  <Text size="m" color="text" weight="regular">
    {points > 0 ? `+${points}` : points}
  </Text>
);

const Penalty: React.FC<{ penalty: number }> = ({ penalty }) => (
  <Text size="m" color={penalty > 0 ? "penalty" : "text"} weight="regular">
    {penalty > 0 ? `-${penalty}` : "–"}
  </Text>
);
