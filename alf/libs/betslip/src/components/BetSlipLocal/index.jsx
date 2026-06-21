import { Box } from '@alf/uikit';
import { getThemesComponent } from '@namespace/themes';
import { BetSlipTabs as DefaultBetSlipTabs } from '../../common/BetSlipTabs';
import useBetSlipConfig from '../../hooks/useBetSlipConfig';

import styles from './index.module.css';

const BetSlipLocal = () => {
  const { tabsConfig = {} } = useBetSlipConfig();
  const TabsComponent = getThemesComponent(DefaultBetSlipTabs, 'BetSlipTabs');

  return (
    <Box
      direction="column"
      className={styles.betslipContainer}
      data-role="betslip-container"
    >
      <TabsComponent config={tabsConfig} />
    </Box>
  );
};

export default BetSlipLocal;
