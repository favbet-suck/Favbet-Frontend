import { BetSlipTabs as BaseBetSlipTabs } from '@namespace/betslip/src/common/BetSlipTabs';

import styles from './index.module.css';

export const BetSlipTabs = (props) => (
  <BaseBetSlipTabs
    {...props}
    classNames={{
      tabsClassName: styles.tabsClassName,
      tabClassName: styles.tabClassName,
      tabActiveClassName: styles.tabActiveClassName,
      betSlipCounterClassName: styles.betSlipCounterClassName
    }}
  />
);
