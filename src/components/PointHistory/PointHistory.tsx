import React from "react";
import { Text } from "@Components/Text/Text";

interface PointHistoryProps {
  pointHistory: number[];
}

// As many as fit on one line on the smallest phone (320px wide)
const maxTaps = 10;

// The points added this turn: the total, with the taps under it when there are several
export const PointHistory: React.FC<PointHistoryProps> = ({ pointHistory }) => {
  if (pointHistory.length === 0) {
    return null;
  }

  const total = pointHistory.reduce((sum, points) => sum + points, 0);
  const taps: (number | string)[] = pointHistory.slice(-maxTaps);

  if (pointHistory.length > maxTaps) {
    taps.unshift("…");
  }

  return (
    <>
      <Text variant="last-points">+{total}</Text>
      {pointHistory.length > 1 && (
        <Text variant="label" color="grey">
          {taps.join(" + ")}
        </Text>
      )}
    </>
  );
};
