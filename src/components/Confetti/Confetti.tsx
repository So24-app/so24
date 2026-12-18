import React, { useState } from "react";
import { Player } from "@Types/types";

interface ConfettiProps {
  player: Player;
}

// Around the player's primary colour, which comes first and most often
const shades: Record<Player, string[]> = {
  player1: [
    "#CE1787",
    "#CE1787",
    "#FF59BF",
    "#F6A8D8",
    "#FF8A66",
    "#FFC2A8",
    "#FFF1F8",
    "#97105F",
  ],
  player2: [
    "#0C85C8",
    "#0C85C8",
    "#3DADDC",
    "#93D3F7",
    "#4FD6CC",
    "#8FA8FF",
    "#F0FAFF",
    "#0A5A94",
  ],
};
const shapes = ["streamer", "circle", "square", "diamond", "rectangle"] as const;
const piecesPerSide = 70;

type Shape = (typeof shapes)[number];
type Side = "left" | "right";

// Bursts once from outside both sides of the screen, up and inwards, and falls down
// behind the content
export const Confetti: React.FC<ConfettiProps> = ({ player }) => {
  const [pieces] = useState(() =>
    Array.from({ length: piecesPerSide * 2 }, (_, i) =>
      createPiece(shades[player], i % 2 === 0 ? "left" : "right")
    )
  );

  return (
    <div className="confetti" aria-hidden>
      {pieces.map(({ shape, style }, i) => (
        <span key={i} className="confetti-path" style={style}>
          {shape === "streamer" ? (
            <svg className="confetti-piece _streamer" viewBox="0 0 14 62">
              <path d="M7 2C15 6 15 12 7 16S-1 26 7 30S15 40 7 44S-1 54 7 60" />
            </svg>
          ) : (
            <span className={`confetti-piece _${shape}`} />
          )}
        </span>
      ))}
    </div>
  );
};

function createPiece(colors: string[], side: Side) {
  const shape = pick(shapes);
  const [width, height] = getSize(shape);
  const across = random(5, 85);

  const style = {
    [side]: "-20px",
    color: pick(colors),
    "--width": `${width}px`,
    "--height": `${height}px`,
    "--across": `${side === "left" ? across : -across}vw`,
    "--rise": `${random(-70, -20)}vh`,
    "--turn": `${shape === "streamer" ? random(-300, 300) : random(-900, 900)}deg`,
    "--duration": `${random(2.6, 4.4)}s`,
    "--delay": `${random(0, 0.25)}s`,
  } as React.CSSProperties;

  return { shape, style };
}

function getSize(shape: Shape): [width: number, height: number] {
  const size = random(6, 10);

  switch (shape) {
    case "streamer":
      return [size * 1.4, size * 6.2];
    case "diamond":
      return [size, size * 1.5];
    case "rectangle":
      return [size * 0.7, size * 1.5];
    case "circle":
    case "square":
      return [size, size];
  }
}

function pick<T>(options: readonly T[]): T {
  return options[Math.floor(Math.random() * options.length)];
}

function random(min: number, max: number) {
  return min + Math.random() * (max - min);
}
