import React from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@Components/Button/Button";
import { Icon } from "@Components/Icon/Icon";
import { Text } from "@Components/Text/Text";
import { Player } from "@Types/types";

interface NoDiceButtonProps {
  player: Player;
  on: boolean;
  onClick: () => void;
  flipped?: boolean;
}

export const NoDiceButton: React.FC<NoDiceButtonProps> = ({
  player,
  on,
  onClick,
  flipped,
}) => {
  const { t } = useTranslation();

  return (
    <Button
      variant="no-dice"
      player={player}
      on={on}
      onClick={onClick}
      flipped={flipped}
    >
      <span className="-df">
        <Icon icon="dieDisabled" alt="" width="16px" height="16px" tinted={on} />
        {on && <Icon icon="annul" alt="" width="16px" height="16px" tinted />}
      </span>
      <Text variant="small" color={on ? "background" : "text"}>
        {on ? t("undo") : t("noDice")}
      </Text>
    </Button>
  );
};
