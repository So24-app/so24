import React from "react";
import clsx from "clsx";
import { Player } from "@Types/types";

interface SharedButtonProps {
  onClick?: () => void;
  disabled?: boolean;
  flipped?: boolean; // upside down, to face the player at the top
}

// Rectangular buttons, from most to least prominent
interface RectangularButtonProps extends SharedButtonProps {
  variant: "filled" | "gradient" | "secondary" | "tertiary";
}

interface PlayerButtonProps extends SharedButtonProps {
  variant: "diamond" | "points";
  player: Player;
}

interface TimerButtonProps extends SharedButtonProps {
  variant: "timer";
  player?: Player; // without a player, the border is the gradient
}

interface UndoButtonProps extends SharedButtonProps {
  variant: "undo";
}

interface NoDiceButtonProps extends SharedButtonProps {
  variant: "no-dice";
  player: Player;
  on: boolean;
}

export type ButtonProps =
  | RectangularButtonProps
  | PlayerButtonProps
  | TimerButtonProps
  | UndoButtonProps
  | NoDiceButtonProps;

// Styles are in styles/components/_button.scss
export const Button: React.FC<React.PropsWithChildren<ButtonProps>> = (
  props
) => (
  <button
    className={clsx(
      "button",
      `_${props.variant}`,
      "player" in props && props.player && `_${props.player}`,
      "on" in props && props.on && "_on",
      props.flipped && "_flipped"
    )}
    onClick={props.onClick}
    disabled={props.disabled}
  >
    <span className="button-content">{props.children}</span>
  </button>
);
