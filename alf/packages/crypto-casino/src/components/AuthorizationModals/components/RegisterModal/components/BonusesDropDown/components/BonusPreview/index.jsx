import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { BONUS_TYPES } from '../../constants';
import { BonusTitle } from '../BonusTitle';

import dropdownStyles from '../../index.module.css';
import styles from './index.module.css';

export const BonusPreview = ({ selectedBonus, isOpen, affiliateId, t }) => {
  if (isOpen) {
    return (
      <Box gap="xs" className={styles.previewRow} align="center">
        <AText size="m" className={clsx(styles.secondaryText, styles.prefix)}>
          {t('web.register.bonus.selected')}
        </AText>

        <AText
          component="div"
          size="m"
          className={clsx(styles.secondaryText, styles.ellipsis)}
        >
          <BonusTitle bonus={selectedBonus} affiliateId={affiliateId} t={t} />
        </AText>
      </Box>
    );
  }

  return (
    <Box gap="s" align="center">
      {selectedBonus.image && (
        <img
          src={selectedBonus.image}
          alt=""
          className={dropdownStyles.bonusIcon}
        />
      )}

      <Box direction="column">
        <Box gap="xs" align="center">
          {selectedBonus.type && (
            <AText
              size="s"
              color="line_bg_4"
              className={clsx(
                dropdownStyles.badge,
                selectedBonus.type === BONUS_TYPES.CASINO &&
                  dropdownStyles.badgeCasino,
                selectedBonus.type === BONUS_TYPES.SPORT &&
                  dropdownStyles.badgeSport
              )}
            >
              {t(`web.register.bonus.tag.${selectedBonus.type}`)}
            </AText>
          )}

          <AText
            size="s"
            color="txt_color_3"
            breed="B"
            className={dropdownStyles.subtitle}
          >
            {t(selectedBonus.webNameKey)}
          </AText>
        </Box>

        <AText
          size="m"
          breed="B"
          color="txt_color_1"
          className={dropdownStyles.title}
        >
          <BonusTitle bonus={selectedBonus} affiliateId={affiliateId} t={t} />
        </AText>
      </Box>
    </Box>
  );
};
