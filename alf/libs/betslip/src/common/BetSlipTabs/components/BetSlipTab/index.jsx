import { clsx } from 'clsx';
import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { useIsLoggedIn } from '@namespace/user/src/store';

import styles from './index.module.css';

export const BetSlipTab = ({
  handleClick,
  tabIndex,
  tabClassName,
  list,
  counterClassName,
  tabActiveClassName,
  betSlipCounterClassName,
  isDesktop
}) => {
  const isLoggedIn = useIsLoggedIn();

  return list.map(({ label, counter, isBetslip = false, type }, index, arr) => (
    <Box
      key={label}
      align="center"
      justify="center"
      data-role={`betslip-tabs-header-${type}`}
      onClick={() => handleClick(index)}
      className={clsx(
        styles.menuTab,
        !isLoggedIn && styles.guestTab,
        isBetslip && styles.specialTab,

        arr.some(({ isBetslip: isBs }) => isBs) &&
          arr.length <= 2 &&
          index !== 0 &&
          isDesktop &&
          styles.fullWidth,

        tabIndex === index && clsx(styles.active, tabActiveClassName),
        tabClassName
      )}
    >
      {isBetslip ? (
        <Box align="center">
          <Icon
            name="icons/nav_menu/betslip_default"
            color="betslip_txt_color_5"
          />
          {counter && (
            <span
              data-role="betslip-counter"
              className={clsx(styles.betSlipCounter, betSlipCounterClassName)}
            >
              {counter}
            </span>
          )}
          {!isDesktop && <div className={styles.betSlipText}>{label}</div>}
        </Box>
      ) : (
        <>
          <div data-text={label} className={styles.betSlipTextLabel}>
            {label}
          </div>
          {counter && (
            <div
              data-role="betslip-counter"
              className={clsx(styles.counter, counterClassName)}
            >
              {counter}
            </div>
          )}
        </>
      )}
    </Box>
  ));
};
