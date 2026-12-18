import React from "react";
import { useTranslation } from "react-i18next";
import { Text } from "@Components/Text/Text";
import { useSkipTutorial } from "@Hooks/useSkipTutorial";
import { tutorialStore } from "@Stores/tutorial";

export const SkipTutorialCheckbox: React.FC = () => {
  const { t } = useTranslation();
  const skipped = useSkipTutorial();

  return (
    <label className="checkbox">
      <input
        type="checkbox"
        checked={skipped}
        onChange={(e) => tutorialStore.setSkipped(e.target.checked)}
      />
      <Text variant="label">{t("skipTutorial")}</Text>
    </label>
  );
};
