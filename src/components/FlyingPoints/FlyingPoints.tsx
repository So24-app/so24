import React, { useRef } from "react";
import { Text } from "@Components/Text/Text";
import { Player } from "@Types/types";

interface FlyingPointsProps {
  pointHistory: number[];
  player: Player;
}

// A "+X" for each tap, which flies up from the score and disappears.
// Each one plays once, when it is added to the page, and then stays invisible.
export const FlyingPoints: React.FC<FlyingPointsProps> = ({
  pointHistory,
  player,
}) => {
  // Taps from before this screen opened, for example before a pause, don't fly again
  const oldTaps = useRef(pointHistory.length);

  oldTaps.current = Math.min(oldTaps.current, pointHistory.length);

  return pointHistory.map(
    (points, i) =>
      i >= oldTaps.current && (
        <span key={i} className="flying-points" aria-hidden>
          <Text variant="points" color={player}>
            +{points}
          </Text>
        </span>
      )
  );
};
