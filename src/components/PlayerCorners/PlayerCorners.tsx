import React from "react";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import { Button } from "@Components/Button/Button";
import { NoDiceButton } from "@Components/NoDiceButton/NoDiceButton";
import { Text } from "@Components/Text/Text";
import { TotalPoints } from "@Components/TotalPoints/TotalPoints";
import { useGameStateContext } from "@Hooks/useGameStateContext";
import {
  useGameStateCurrentPlayer,
  useGameStatePenalty,
  useGameStatePlayer1,
  useGameStatePlayer2,
} from "@Hooks/useGameStateStore";
import { Player } from "@Types/types";

interface PlayerCornersProps {
  player: Player;
  onPass: () => void;
  flipped?: boolean; // upside down, to face the player at the top
}

// A player's edge of the screen: "No dice", "Pass" on their turn, and their score
export const PlayerCorners: React.FC<PlayerCornersProps> = ({
  player,
  onPass,
  flipped,
}) => {
  const { t } = useTranslation();
  const { toggleNoDice } = useGameStateContext();
  const currentPlayer = useGameStateCurrentPlayer();
  const player1 = useGameStatePlayer1();
  const player2 = useGameStatePlayer2();
  const penalty = useGameStatePenalty(player);
  const { points, noDice, pointHistory } = player === "player1" ? player1 : player2;

  return (
    <div className={clsx("player-corners", flipped && "-t-r180dg")}>
      <div className="player-corner">
        <NoDiceButton
          player={player}
          on={noDice}
          onClick={() => toggleNoDice(player)}
        />
      </div>
      {currentPlayer === player && (
        <div className="diamond-space _pass">
          <Button variant="pass" player={player} onClick={onPass}>
            <Text variant="action">{t("pass")}</Text>
          </Button>
        </div>
      )}
      <div className="player-corner _end">
        <TotalPoints
          points={points}
          penalty={penalty}
          pointHistory={pointHistory}
          player={player}
        />
      </div>
    </div>
  );
};
