import { forwardRef, memo } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const MoreSlide = memo(
  forwardRef(({ data, onClick, isSelected }, ref) => {
    const { t } = useI18n();

    const renderIcons = () => {
      return (
        <Box>
          {data.slice(0, 3).map(({ icon, name }, i) => (
            <img
              key={name}
              src={icon}
              alt={name}
              className={clsx(styles.icon, styles[`icon-${i + 1}`])}
            />
          ))}
        </Box>
      );
    };

    return (
      <Box
        ref={ref}
        align="center"
        justify="center"
        className={clsx([styles.container, isSelected && styles.selected])}
        data-testid="slide-more"
        onClick={onClick}
      >
        {renderIcons()}
        <AText className={styles.moreText}>
          {t('web.deposit.currencyMoreButton')}
        </AText>
        <Icon name="icons/general/nav/right" size="2xs" />
      </Box>
    );
  })
);
