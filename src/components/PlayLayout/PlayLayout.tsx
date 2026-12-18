import React from "react";
import clsx from "clsx";
import { PlayerCorners } from "@Components/PlayerCorners/PlayerCorners";
import { useGameStateCurrentPlayer } from "@Hooks/useGameStateStore";

interface PlayLayoutProps {
  onPass: () => void;
}

// Both players' corners, with the middle of the screen facing the current player
export const PlayLayout: React.FC<React.PropsWithChildren<PlayLayoutProps>> = ({
  onPass,
  children,
}) => {
  const currentPlayer = useGameStateCurrentPlayer();

  return (
    <div className="screen">
      <PlayerCorners player="player2" onPass={onPass} flipped />
      <div
        className={clsx(
          "screen-middle",
          currentPlayer === "player2" && "-t-r180dg"
        )}
      >
        {children}
      </div>
      <PlayerCorners player="player1" onPass={onPass} />
    </div>
  );
};
