import React from "react";
import clsx from "clsx";

// Sizes and weights are defined in styles/variables/_fonts.scss
export type TextVariant =
  | "logo"
  | "timer"
  | "last-points"
  | "times-up"
  | "title"
  | "tutorial-title"
  | "start"
  | "score"
  | "points"
  | "action"
  | "body"
  | "instruction"
  | "label"
  | "turn-count"
  | "small"
  | "turn-label";

type TextColor = "text" | "background" | "grey" | "player1" | "player2" | "penalty";

interface TextProps {
  variant: TextVariant;
  color?: TextColor; // default text
}

const colorClasses: Record<TextColor, string> = {
  text: "-c-text",
  background: "-c-background",
  grey: "-c-grey",
  player1: "-c-player1-secondary",
  player2: "-c-player2-secondary",
  penalty: "-c-penalty",
};

export const Text: React.FC<React.PropsWithChildren<TextProps>> = ({
  variant,
  color = "text",
  children,
}) => (
  <span className={clsx(`text-${variant}`, colorClasses[color])}>
    {children}
  </span>
);
