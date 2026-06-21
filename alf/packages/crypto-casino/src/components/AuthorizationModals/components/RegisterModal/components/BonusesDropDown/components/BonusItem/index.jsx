import clsx from 'clsx';
import { AText, Box, Radio } from '@alf/uikit';
import { BONUS_TYPES } from '../../constants';
import { BonusTitle } from '../BonusTitle';

import dropdownStyles from '../../index.module.css';
import styles from './index.module.css';

export const BonusItem = ({
  bonus,
  subtitle,
  showMeta,
  isChecked,
  onSelect,
  affiliateId,
  t
}) => {
  return (
    <Box
      className={clsx(styles.item, isChecked && styles.active)}
      onClick={onSelect}
    >
      <Box gap="s" align="center" className={styles.content}>
        {bonus.image && (
          <img src={bonus.image} alt="" className={dropdownStyles.bonusIcon} />
        )}

        <Box direction="column">
          <Box gap="xs" align="center">
            {showMeta && bonus.type && (
              <AText
                size="s"
                color="line_bg_4"
                className={clsx(
                  dropdownStyles.badge,
                  bonus.type === BONUS_TYPES.CASINO &&
                    dropdownStyles.badgeCasino,
                  bonus.type === BONUS_TYPES.SPORT && dropdownStyles.badgeSport
                )}
              >
                {t(`web.register.bonus.tag.${bonus.type}`)}
              </AText>
            )}
            {subtitle && (
              <AText
                size="s"
                breed="B"
                color="txt_color_3"
                className={dropdownStyles.subtitle}
              >
                {subtitle}
              </AText>
            )}
          </Box>

          <AText
            size="m"
            breed="B"
            color="txt_color_1"
            className={dropdownStyles.title}
          >
            <BonusTitle bonus={bonus} affiliateId={affiliateId} t={t} />
          </AText>
        </Box>
      </Box>

      <Radio
        size="m"
        classNames={{
          radioClassName: styles.radio,
          wrapperClassName: styles.radioWrapper
        }}
        checked={isChecked}
      />
    </Box>
  );
};
