import { useState } from 'react';
import { Box, Overlay } from '@alf/uikit';
import { COMPONENTS_TYPES, useComponentConfig } from '@namespace/cms';
import { Loader } from '@namespace/common';
import { useExclusion } from '@namespace/responsible-gambling';
import { BonusListGridWrapper } from '../../common/BonusListGridWrapper';
import { useLoadAllBonusCounters } from '../../hooks';
import { BonusesBlocked } from '../BonusesBlocked';
import { BonusHunterWrapper } from '../BonusHunterWrapper';
import { EmptyBonusList } from '../EmptyBonusList';
import FreeSpinBonusesListV2 from '../FreeSpinBonusesListV2';
import FundsBonusesListV2 from '../FundsBonusesListV2';
import { HistoryButton } from '../HistoryButton';
import { PromoCodeBar } from '../PromoCodeBar';
import { RiskFreeBonusesList as RiskFreeBonusesListV2 } from '../RiskFreeBonusesListV2';

import styles from './index.module.css';

const bonusesListsComponents = {
  [COMPONENTS_TYPES.FUNDS_BONUSES_LIST]: FundsBonusesListV2,
  [COMPONENTS_TYPES.FREE_SPIN_BONUSES_LIST]: FreeSpinBonusesListV2,
  [COMPONENTS_TYPES.RISK_FREE_BONUSES_LIST]: RiskFreeBonusesListV2
};

export const BonusesV2Section = () => {
  const { bonusesComponents = [] } = useComponentConfig();
  const { isLoading, isUserSelfExcluded } = useExclusion();

  // need to know actual bonuses length instead of counters
  // because some bonuses exist without being included into counters
  const [bonusesEmptyState, setBonusesEmptyState] = useState({
    [COMPONENTS_TYPES.FUNDS_BONUSES_LIST]: false,
    [COMPONENTS_TYPES.FREE_SPIN_BONUSES_LIST]: false,
    [COMPONENTS_TYPES.RISK_FREE_BONUSES_LIST]: false
  });
  const isNoBonuses = Object.values(bonusesEmptyState).every(Boolean);

  const setIsEmptyBonuses = (type) => {
    setBonusesEmptyState((prevState) => ({
      ...prevState,
      [type]: true
    }));
  };
  useLoadAllBonusCounters();

  if (isLoading) {
    return (
      <Overlay>
        <Loader />
      </Overlay>
    );
  }

  if (isUserSelfExcluded) {
    return <BonusesBlocked />;
  }

  if (isNoBonuses) {
    return (
      <BonusHunterWrapper>
        <Box direction="column" className={styles.wrapper}>
          <Box margin="0" direction="column" className={styles.header}>
            <PromoCodeBar />
          </Box>
          <EmptyBonusList />
        </Box>
      </BonusHunterWrapper>
    );
  }

  return (
    <BonusHunterWrapper>
      <Box direction="column" className={styles.wrapper}>
        <Box direction="column" className={styles.header}>
          <PromoCodeBar />
        </Box>
        <Box direction="column" className={styles.bonusesWrapper}>
          <BonusListGridWrapper>
            {bonusesComponents.map((component) => {
              const ListComponent = bonusesListsComponents[component?.type];

              return (
                <ListComponent
                  key={component?.type}
                  {...component?.config}
                  setIsEmptyBonusList={() => setIsEmptyBonuses(component?.type)}
                />
              );
            })}
          </BonusListGridWrapper>
          <HistoryButton title="web.account.bonuses.historyButtonLabel" />
        </Box>
      </Box>
    </BonusHunterWrapper>
  );
};
