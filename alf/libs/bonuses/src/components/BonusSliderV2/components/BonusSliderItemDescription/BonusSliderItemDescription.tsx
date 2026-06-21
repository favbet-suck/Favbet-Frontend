import { ReactElement } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useDepositBonusCardContent } from '../../../../hooks/useDepositBonusCardContent';
import {
  NormalizedBsDepositBonus,
  NormalizedCrmDepositFreeSpinBonus,
  NormalizedCrmDepositFundsBonus
} from '../../../../types';

import styles from './index.module.css';

type BonusSliderDescriptionBonus =
  | {
      bonusName: string;
      type: 'default';
    }
  | NormalizedBsDepositBonus
  | NormalizedCrmDepositFreeSpinBonus
  | NormalizedCrmDepositFundsBonus;
type BonusSliderItemDescriptionProps = {
  bonus: BonusSliderDescriptionBonus;
  userCurrency: string;
  isAutoSelectableBonus?: boolean;
};

const isDefaultBonusSliderDescription = (
  bonus: BonusSliderDescriptionBonus
): bonus is Extract<BonusSliderDescriptionBonus, { type: 'default' }> =>
  bonus.type === 'default';

type RegularBonusSliderDescriptionBonus =
  | NormalizedBsDepositBonus
  | NormalizedCrmDepositFreeSpinBonus
  | NormalizedCrmDepositFundsBonus;

const DefaultBonusSliderItemDescription = ({
  bonus
}: {
  bonus: Extract<BonusSliderDescriptionBonus, { type: 'default' }>;
}): ReactElement => {
  const { t } = useI18n();

  return (
    <Box className={styles.textWrapper} padding="s" direction="column">
      <AText
        className={styles.title}
        breed="BU"
        size="m"
        color="po_txt_color_1"
      >
        {t(bonus.bonusName)}
      </AText>
    </Box>
  );
};

const RegularBonusSliderItemDescription = ({
  bonus,
  userCurrency,
  isAutoSelectableBonus
}: {
  bonus: RegularBonusSliderDescriptionBonus;
  userCurrency: string;
  isAutoSelectableBonus?: boolean;
}): ReactElement => {
  const { t } = useI18n();

  const {
    bonusTitle,
    bonusDescriptionTitle1,
    bonusDescriptionTitle2,
    bonusDescriptionValue1,
    bonusDescriptionValue2
  } = useDepositBonusCardContent({ bonus, userCurrency });

  return (
    <Box className={styles.textWrapper} padding="s" direction="column">
      <AText
        className={styles.title}
        breed="BU"
        size={isAutoSelectableBonus ? 'xs' : 'm'}
        color="po_txt_color_1"
      >
        {bonusTitle}
      </AText>
      {!isAutoSelectableBonus && <Box top="s" />}
      <Box className={styles.text} padding="0 0 xs 0">
        <AText
          breed="R"
          size="xs"
          color="po_txt_color_1"
          className={styles.textTitle}
        >
          {t(bonusDescriptionTitle1)}
        </AText>
        <Box className={styles.textValue}>
          <AText breed="B" size="xs" color="po_txt_color_1">
            {bonusDescriptionValue1}
          </AText>
        </Box>
      </Box>
      <Box>
        <AText
          breed="R"
          size="xs"
          color="po_txt_color_1"
          className={styles.textTitle}
        >
          {t(bonusDescriptionTitle2)}
        </AText>
        <AText breed="B" size="xs" color="po_txt_color_1">
          {bonusDescriptionValue2}
        </AText>
      </Box>
    </Box>
  );
};

export const BonusSliderItemDescription = (
  props: BonusSliderItemDescriptionProps
): ReactElement => {
  const { bonus, userCurrency, isAutoSelectableBonus } = props;

  if (isDefaultBonusSliderDescription(bonus)) {
    return <DefaultBonusSliderItemDescription bonus={bonus} />;
  }

  return (
    <RegularBonusSliderItemDescription
      bonus={bonus}
      userCurrency={userCurrency}
      isAutoSelectableBonus={isAutoSelectableBonus}
    />
  );
};
