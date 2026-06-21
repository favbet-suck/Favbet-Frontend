import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useDepositBonusCardContent } from '../../../../../../hooks/useDepositBonusCardContent';
import {
  NormalizedBsDepositBonus,
  NormalizedCrmDepositFreeSpinBonus,
  NormalizedCrmDepositFundsBonus
} from '../../../../../../types';

import styles from '../../../../index.module.css';

export const Description = ({
  isActiveBonus,
  bonus,
  userCurrency
}: {
  isActiveBonus: boolean;
  bonus:
    | NormalizedBsDepositBonus
    | NormalizedCrmDepositFreeSpinBonus
    | NormalizedCrmDepositFundsBonus;
  userCurrency: string;
}) => {
  const { t } = useI18n();

  const {
    bonusTitle,
    bonusDescriptionTitle1,
    bonusDescriptionTitle2,
    bonusDescriptionValue1,
    bonusDescriptionValue2
  } = useDepositBonusCardContent({ bonus, userCurrency });

  const { imageColorAccent } = bonus;

  return (
    <div className={styles.textWrapper}>
      <AText
        className={styles.title}
        breed="BU"
        size="m"
        color={isActiveBonus ? 'po_txt_color_6' : 'po_txt_color_1'}
      >
        {bonusTitle}
      </AText>
      {bonusDescriptionTitle1 && (
        <Box
          className={clsx([styles.text, styles[imageColorAccent]])}
          direction="column"
        >
          <Box>
            <AText
              breed="R"
              size="xs"
              color="po_txt_color_6"
              className={styles.textTitle}
            >
              {t(bonusDescriptionTitle1)}
            </AText>
            <AText
              breed="B"
              size="xs"
              color="po_txt_color_6"
              overflow="ellipsis"
            >
              {bonusDescriptionValue1}
            </AText>
          </Box>
          <Box>
            <AText
              breed="R"
              size="xs"
              color="po_txt_color_6"
              className={styles.textTitle}
            >
              {t(bonusDescriptionTitle2)}
            </AText>
            <AText
              overflow="ellipsis"
              breed="B"
              size="xs"
              color="po_txt_color_6"
            >
              {bonusDescriptionValue2}
            </AText>
          </Box>
        </Box>
      )}
    </div>
  );
};
