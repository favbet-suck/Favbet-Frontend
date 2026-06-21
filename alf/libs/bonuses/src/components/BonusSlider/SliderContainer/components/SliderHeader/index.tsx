import { useMemo } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  NormalizedBsDepositBonus,
  NormalizedCrmDepositFreeSpinBonus,
  NormalizedCrmDepositFundsBonus
} from '../../../../../types';

import styles from './index.module.css';

export const SliderHeader = ({
  bonuses,
  activeBonusId,
  arrowActiveStatus,
  onClickArrowLeft,
  onClickArrowRight
}: {
  bonuses: (
    | NormalizedBsDepositBonus
    | NormalizedCrmDepositFundsBonus
    | NormalizedCrmDepositFreeSpinBonus
  )[];
  activeBonusId: number | null;
  arrowActiveStatus?: {
    isLeftArrowHidden: boolean;
    isRightArrowHidden: boolean;
  };
  onClickArrowLeft?: () => void;
  onClickArrowRight?: () => void;
}) => {
  const { t } = useI18n();
  const { isLeftArrowHidden, isRightArrowHidden } = arrowActiveStatus || {};
  const bonusTitle = useMemo(() => {
    const { fullBonusTitle = '' } =
      bonuses?.find((bonus) => bonus?.bonusId === activeBonusId) || {};
    return fullBonusTitle;
  }, [activeBonusId, bonuses]);

  return (
    <Box align="center" className={styles.container}>
      <Box className={styles.navigationContainer} gap="xxs">
        <Box
          onClick={!isLeftArrowHidden ? onClickArrowLeft : () => {}}
          className={clsx([
            styles.iconContainer,
            isLeftArrowHidden && styles.disabledIconContainer
          ])}
        >
          <Icon
            className={styles.navigationIcon}
            name="icons/general/nav/back-nav"
          />
        </Box>
        <Box
          onClick={!isRightArrowHidden ? onClickArrowRight : () => {}}
          className={clsx([
            styles.iconContainer,
            isRightArrowHidden && styles.disabledIconContainer
          ])}
        >
          <Icon
            className={styles.navigationIcon}
            name="icons/general/nav/next-nav"
          />
        </Box>
      </Box>
      <Box className={styles.bonusTitle} gap="xs">
        <AText size="m" color="po_txt_color_1" breed="R">
          {`${t('web.personaloffice.deposit.bonus.deposit.bonuscarusel')}:`}
        </AText>
        <AText size="m" color="po_txt_color_1" breed="B">
          {bonusTitle ||
            t('web.personaloffice.deposit.bonus.deposit.nonebonuses')}
        </AText>
      </Box>
    </Box>
  );
};
