import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { type BonusDropdownItemType } from '../../../../types';
import { isDefaultBonus } from '../../../../utils';

import styles from './index.module.css';

type BonusLabelProps = {
  bonus: BonusDropdownItemType;
};

export const BonusLabel = ({ bonus }: BonusLabelProps) => {
  const { t } = useI18n();

  if (isDefaultBonus(bonus) || !bonus.labels) {
    return null;
  }

  return (
    <Box gap="s" align="center">
      {bonus.labels.map((label) => {
        const isSports = label === 'sportsbook';

        return (
          <AText
            key={label}
            breed="BU"
            size="s"
            color="body_color_1"
            className={clsx(styles.label, {
              [styles.sports]: isSports
            })}
          >
            {t(
              `web.personaloffice.bonuses.bet.type.${isSports ? 'sports' : 'casino'}`
            )}
          </AText>
        );
      })}
    </Box>
  );
};
