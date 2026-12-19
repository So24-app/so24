import React, { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Background } from "@Components/Background/Background";
import { Button } from "@Components/Button/Button";
import { Icon } from "@Components/Icon/Icon";
import { Text } from "@Components/Text/Text";
import {
  TutorialPage,
  TutorialPicture,
} from "@Components/TutorialPicture/TutorialPicture";
import { tutorialStore } from "@Stores/tutorial";

const pages: TutorialPage[] = ["share", "pass", "points", "noDice", "extraTurns"];

// How far a finger has to move sideways to change the page
const swipeDistance = 50;

// Shown after choosing a mode, until it has been skipped or finished once
export const TutorialScreen: React.FC = () => {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const page = pages[index];
  const isLast = index === pages.length - 1;

  // Ticks "Skip tutorial" on the first screen, so that it doesn't come back every match
  const close = () => tutorialStore.setSkipped(true);

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) {
      return;
    }

    const x = e.changedTouches[0].clientX - touchStart.current.x;
    const y = e.changedTouches[0].clientY - touchStart.current.y;

    touchStart.current = null;

    if (Math.abs(x) >= swipeDistance && Math.abs(x) > Math.abs(y)) {
      setIndex(Math.min(Math.max(index + (x < 0 ? 1 : -1), 0), pages.length - 1));
    }
  };

  return (
    <div
      className="screen"
      onTouchStart={(e) => {
        touchStart.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }}
      onTouchEnd={handleTouchEnd}
    >
      <div className="tutorial-half">
        <div className="tutorial-skip">
          {!isLast && (
            <Button variant="plain" onClick={close}>
              <Text variant="label">{t("skipTutorial")}</Text>
              <Icon icon="arrow" alt="" />
            </Button>
          )}
        </div>
        <div className="tutorial-text" aria-live="polite">
          <Text variant="tutorial-title">{t(`tutorial.${page}.title`)}</Text>
          <Text variant="instruction">{t(`tutorial.${page}.text`)}</Text>
        </div>
      </div>
      <TutorialPicture key={page} page={page} />
      <div className="tutorial-half _bottom">
        <div
          className="tutorial-dots"
          style={{ "--index": index } as React.CSSProperties}
        >
          {pages.map((p, i) => (
            <button
              key={p}
              className="tutorial-dot"
              aria-label={t("tutorial.page", { page: i + 1 })}
              aria-current={i === index ? "step" : undefined}
              onClick={() => setIndex(i)}
            />
          ))}
          <span className="tutorial-die">
            <Icon icon="dieColor" alt="" width="32px" height="32px" />
          </span>
        </div>
        <div className="tutorial-next">
          <Button
            variant="filled"
            onClick={() => (isLast ? close() : setIndex(index + 1))}
          >
            <Text variant="body">{isLast ? t("startMatch") : t("next")}</Text>
          </Button>
        </div>
      </div>
      <Background />
    </div>
  );
};
