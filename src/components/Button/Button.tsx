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

// Only text and an icon, without padding
interface PlainButtonProps extends SharedButtonProps {
  variant: "plain";
}

interface PlayerButtonProps extends SharedButtonProps {
  variant: "diamond" | "pass" | "points";
  player: Player;
}

// Without a player: the gradient border that flows around the button
interface TimerButtonProps extends SharedButtonProps {
  variant: "timer";
  player?: undefined;
}

interface PlayTimerButtonProps extends SharedButtonProps {
  variant: "timer";
  player: Player;
  timeLeft: number; // from 100 to 0
  timeLeftInSteps: number; // the same, once a second, for people who turned off motion
}

interface SquareButtonProps extends SharedButtonProps {
  variant: "undo" | "language";
}

interface NoDiceButtonProps extends SharedButtonProps {
  variant: "no-dice";
  player: Player;
  on: boolean;
}

export type ButtonProps =
  | RectangularButtonProps
  | PlainButtonProps
  | PlayerButtonProps
  | TimerButtonProps
  | PlayTimerButtonProps
  | SquareButtonProps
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
    {"timeLeft" in props && (
      <span
        className="timer-empty"
        style={
          {
            "--left": `${props.timeLeft}%`,
            "--left-in-steps": `${props.timeLeftInSteps}%`,
          } as React.CSSProperties
        }
      />
    )}
    <span className="button-content">{props.children}</span>
  </button>
);
