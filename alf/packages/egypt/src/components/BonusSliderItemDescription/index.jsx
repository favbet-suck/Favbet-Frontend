import { AText, Box } from '@alf/uikit';
import { useDepositBonusCardContent } from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const BonusSliderItemDescription = ({
  bonus,
  isSelected,
  userCurrency,
  isAutoSelectableBonus
}) => {
  const { t } = useI18n();

  const {
    bonusTitle,
    bonusDescriptionTitle1,
    bonusDescriptionTitle2,
    bonusDescriptionValue1,
    bonusDescriptionValue2
  } = useDepositBonusCardContent({ bonus, userCurrency, withCurrency: true });

  if (isAutoSelectableBonus) {
    return (
      <Box padding="s" gap="xs" direction="column">
        <AText overflow="ellipsis" breed="BU" size="xs">
          {t(bonusTitle)}
        </AText>
        {bonusDescriptionValue1 && (
          <Box align="end" gap="xs">
            <AText size="xs">{t(bonusDescriptionTitle1)}</AText>
            <AText size="xs" breed="B">
              {bonusDescriptionValue1}
            </AText>
          </Box>
        )}
      </Box>
    );
  }

  return (
    <Box
      gap="xs"
      padding="s"
      direction="column"
      className={styles.descriptionWrapper}
    >
      <AText
        size="s"
        breed="BU"
        color={isSelected ? 'accent_color_2' : 'po_txt_color_1'}
        className={styles.title}
      >
        {bonusTitle}
      </AText>
      {bonusDescriptionValue1 && (
        <Box direction="column" justify="start">
          <AText size="xs">{t(bonusDescriptionTitle1)}</AText>
          <AText size="m" breed="B">
            {bonusDescriptionValue1}
          </AText>
        </Box>
      )}
      {bonusDescriptionValue2 && (
        <Box
          gap="xs"
          width="100%"
          justify="end"
          className={styles.bonusDescriptionValue2}
        >
          <AText size="xs">{t(bonusDescriptionTitle2)}</AText>
          <AText size="xs" breed="B">
            {bonusDescriptionValue2}
          </AText>
        </Box>
      )}
    </Box>
  );
};
