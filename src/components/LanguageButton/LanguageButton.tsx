import React from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@Components/Button/Button";
import { Icon } from "@Components/Icon/Icon";
import { Text } from "@Components/Text/Text";
import { setLanguage } from "../../i18n";

// Shows the current language, and changes to the other one
export const LanguageButton: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isItalian = i18n.language === "it";

  return (
    <Button
      variant="language"
      onClick={() => setLanguage(isItalian ? "en" : "it")}
    >
      <Icon
        className="language-flag"
        icon={isItalian ? "flagIt" : "flagEn"}
        alt={t("changeLanguage")}
      />
      <Text variant="small">{isItalian ? "IT" : "EN"}</Text>
    </Button>
  );
};
