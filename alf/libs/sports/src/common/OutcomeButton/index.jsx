import { memo } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { INCREASED_ODDS } from '../../constants';
import { IncreasedOddsIcon } from '../IncreasedOddsIcon';

import styles from './index.module.css';

const OutcomeButtonBare = ({
  isSelected,
  outcomeChange,
  isShowOutcome,
  increasedOdds,
  name,
  onClick,
  coefficient,
  isDisabled = false,
  lineView = 'button',
  className,
  isDesktopDevice,
  outcomeTypeId,
  eventId
}) => (
  <Box
    data-role={[
      'outcome-btn',
      lineView,
      isSelected && 'active',
      eventId,
      outcomeTypeId
    ]
      .filter(Boolean)
      .join('-')}
    align="center"
    justify={name ? 'between' : 'center'}
    padding={name ? '0 s' : '0'}
    className={clsx([
      styles.outcome,
      styles[lineView],
      isSelected && styles.active,
      outcomeChange && isShowOutcome && styles[outcomeChange],
      !isShowOutcome && styles.locked,
      isDesktopDevice && styles.desktopStyles,
      className
    ])}
    onClick={onClick}
  >
    {name && (
      <Box right="xs">
        <AText breed="R" size="xs" className={styles.outcomeName}>
          {name}
        </AText>
      </Box>
    )}
    {/* eslint-disable-next-line no-nested-ternary */}
    {isShowOutcome ? (
      <Box align="center">
        {increasedOdds === INCREASED_ODDS.YES && <IncreasedOddsIcon />}
        <AText
          data-role={`outcome-btn-${eventId}-coef`}
          align="right"
          size="m"
          className={styles.coef}
        >
          {coefficient}
        </AText>
      </Box>
    ) : isDisabled ? (
      <Box
        justify="center"
        align="center"
        className={styles.lineLogo}
        data-role="logo-icon"
      >
        <img
          src={`/images/sports/lineLogo/lineLogo${lineView}.svg`}
          alt="outcome icon"
          className={styles[lineView]}
        />
      </Box>
    ) : (
      <Icon
        name="icons/odd/lock"
        size="m"
        className={`${styles.lockedIcon} ${styles[lineView]}`}
        data-role="lock-icon"
      />
    )}
  </Box>
);

export const OutcomeButton = memo(OutcomeButtonBare);
