import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useDepositBonusCardContent } from '../../../../../../libs/bonuses/hooks';
import { BonusSliderItemDescriptionWrapper } from '../../../../common/BonusSliderItemDescriptionWrapper';

import styles from './index.module.css';

export const BonusSliderItemDescription = ({
  bonus,
  selectedDepositCurrency,
  isAutoSelectableBonus,
  sliderIndex,
  isActive,
  children
}) => {
  const { t } = useI18n();
  const { bonusTitle, bonusDescriptionTitle1, bonusDescriptionValue1 } =
    useDepositBonusCardContent({ bonus, selectedDepositCurrency });

  return (
    <BonusSliderItemDescriptionWrapper
      isAutoSelectableBonus={isAutoSelectableBonus}
      bonus={bonus}
      sliderIndex={sliderIndex}
      isActive={isActive}
      bonusTitle={bonusTitle}
      currency={selectedDepositCurrency}
    >
      <Box className={styles.text} padding="0 0 xs 0">
        <AText
          breed="R"
          size="xs"
          color="txt_color_2"
          className={styles.textTitle}
        >
          {t(bonusDescriptionTitle1)}
        </AText>
        <Box className={styles.textValue}>
          <AText breed="B" size="xs" color="txt_color_2">
            {bonusDescriptionValue1}
          </AText>
        </Box>
      </Box>
      {children}
    </BonusSliderItemDescriptionWrapper>
  );
};
