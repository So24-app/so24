import React from "react";
import { useTranslation } from "react-i18next";
import { Text } from "@Components/Text/Text";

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
        gridTemplateColumns: "72px auto 72px",
        alignItems: "center",
        justifyItems: "center",
        gap: "20px 24px",
        marginTop: "50px",
      }}
    >
      <FinalScore points={player1.totalPoints} />
      <Label>{t("finalScore")}</Label>
      <FinalScore points={player2.totalPoints} />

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

const FinalScore: React.FC<{ points: number }> = ({ points }) => (
  <Text size="l" color={points < 0 ? "penalty" : "text"} weight="regular">
    {points}
  </Text>
);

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
