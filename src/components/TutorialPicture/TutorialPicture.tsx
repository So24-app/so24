import React from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@Components/Button/Button";
import { Icon } from "@Components/Icon/Icon";
import { NoDiceButton } from "@Components/NoDiceButton/NoDiceButton";
import { Text } from "@Components/Text/Text";

export type TutorialPage = "share" | "pass" | "points" | "noDice" | "extraTurns";

interface TutorialPictureProps {
  page: TutorialPage;
}

// Made of the same buttons as the play screen, but only to look at: the text explains them
export const TutorialPicture: React.FC<TutorialPictureProps> = ({ page }) => (
  <div className="tutorial-picture" aria-hidden>
    {pictures[page]}
  </div>
);

const Share: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="tutorial-share">
      <div className="-t-r180dg">
        <Text variant="label" color="player2">
          {t("player", { player: 2 })}
        </Text>
      </div>
      <div className="tutorial-phone">
        <span className="tutorial-phone-side _player2" />
        <Icon icon="die" alt="" width="28px" height="28px" />
        <span className="tutorial-phone-side _player1" />
      </div>
      <Text variant="label" color="player1">
        {t("player", { player: 1 })}
      </Text>
    </div>
  );
};

const Pass: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="diamond-space _pass">
      <Button variant="pass" player="player1" disabled>
        <Text variant="action">{t("pass")}</Text>
      </Button>
    </div>
  );
};

const Points: React.FC = () => (
  <div className="tutorial-points">
    <div className="last-points">
      <Text variant="last-points">+3</Text>
      <div className="last-points-undo">
        <Button variant="undo" disabled>
          <Icon icon="annul" alt="" />
        </Button>
      </div>
    </div>
    <div className="point-buttons">
      {Array.from({ length: 5 }, (_, i) => (
        <Button key={i} variant="points" player="player1" disabled>
          <Text variant="points">{i + 1}</Text>
        </Button>
      ))}
    </div>
  </div>
);

const NoDice: React.FC = () => (
  <div className="tutorial-no-dice">
    <NoDiceButton player="player1" on={false} disabled />
    <Icon icon="arrow" alt="" width="27px" height="21px" />
    <NoDiceButton player="player1" on disabled />
  </div>
);

const ExtraTurns: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="tutorial-extra-turns">
      {[1, 2, 3].map((turns) => (
        <div key={turns} className="tutorial-extra-turn">
          <Text variant="title" color="penalty">
            -{turns * 2 - 1}
          </Text>
          <Text variant="turn-count" color="grey">
            {t("extraTurn", { count: turns })}
          </Text>
        </div>
      ))}
    </div>
  );
};

const pictures: Record<TutorialPage, React.ReactNode> = {
  share: <Share />,
  pass: <Pass />,
  points: <Points />,
  noDice: <NoDice />,
  extraTurns: <ExtraTurns />,
};
