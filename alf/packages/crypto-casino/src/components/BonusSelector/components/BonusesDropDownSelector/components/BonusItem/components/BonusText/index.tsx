import { useMemo } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { BONUS_DETAILS_KEYS } from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';
import { type BonusDropdownItemType } from '../../../../types';
import { isDefaultBonus } from '../../../../utils';
import { BonusLabel } from '../BonusLabel';

import styles from './index.module.css';

type BonusTextProps = {
  bonus: BonusDropdownItemType;
  isInDropdownHeader?: boolean;
};

export const BonusText = ({ bonus, isInDropdownHeader }: BonusTextProps) => {
  const { t } = useI18n();
  const visibleBonusDetails = useMemo(
    () =>
      !isDefaultBonus(bonus)
        ? bonus.details.filter(({ isDisplay }) => isDisplay)
        : [],
    [bonus]
  );
  const minDeposit = useMemo(
    () =>
      visibleBonusDetails.find(
        (detail) => detail.key === BONUS_DETAILS_KEYS.MIN_DEPOSIT
      )?.value ||
      visibleBonusDetails.find(
        (detail) => detail.key === BONUS_DETAILS_KEYS.MIN_DEPOSIT_ACTIVATE
      )?.value,
    [visibleBonusDetails]
  );

  return (
    <Box className={styles.itemText}>
      {isDefaultBonus(bonus) ? (
        <AText
          breed="R"
          size={isInDropdownHeader ? 'l' : 'm'}
          color="input_txt"
        >
          {t(bonus.title)}
        </AText>
      ) : (
        <>
          <Box
            className={clsx(styles.titleWrapper, {
              [styles.inHeader]: isInDropdownHeader
            })}
          >
            <AText
              breed="BU"
              size={isInDropdownHeader ? 'l' : 'm'}
              color="input_txt"
              className={styles.itemTitle}
            >
              {t(bonus.title)}
            </AText>
          </Box>
          <Box gap="xs" align="center" wrap={true}>
            {minDeposit && (
              <AText breed="B" size="s" color="input_help_txt">
                {`${t('web.personaloffice.bonuses.min.deposit')} ${minDeposit}`}
              </AText>
            )}
            <BonusLabel bonus={bonus} />
          </Box>
        </>
      )}
    </Box>
  );
};
