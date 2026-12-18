import React from "react";
import { Text } from "@Components/Text/Text";

interface PointHistoryProps {
  pointHistory: number[];
}

// Shows only the last points added
export const PointHistory: React.FC<PointHistoryProps> = ({ pointHistory }) =>
  pointHistory.length > 0 && (
    <Text variant="last-points">+{pointHistory[pointHistory.length - 1]}</Text>
  );
