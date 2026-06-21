import { useMemo, useState } from 'react';
import { Box } from '@alf/uikit';
import { COMPONENTS_TYPES, useComponentConfig } from '@namespace/cms';
import { BonusListGridWrapper } from '../../common/BonusListGridWrapper';
import { BonusHunterWrapper } from '../BonusHunterWrapper';
import { EmptyBonusList } from '../EmptyBonusList';
import FreeSpinBonusesHistoryListV2 from '../FreeSpinBonusesHistoryListV2';
import FundsBonusesHistoryListV2 from '../FundsBonusesHistoryListV2';
import { RiskFreeBonusesHistoryListV2 } from '../RiskFreeBonusesHistoryListV2';

import styles from './index.module.css';

const bonusesListsComponents = {
  [COMPONENTS_TYPES.FUNDS_BONUSES_HISTORY_LIST]: FundsBonusesHistoryListV2,
  [COMPONENTS_TYPES.FREE_SPIN_BONUSES_HISTORY_LIST]:
    FreeSpinBonusesHistoryListV2,
  [COMPONENTS_TYPES.RISK_FREE_BONUSES_HISTORY_LIST]:
    RiskFreeBonusesHistoryListV2
};

export const BonusesV2HistorySection = () => {
  const { bonusesComponents = [] } = useComponentConfig();

  const [isEmptyBonuses, setIsEmptyBonuses] = useState({
    [COMPONENTS_TYPES.FUNDS_BONUSES_HISTORY_LIST]: false,
    [COMPONENTS_TYPES.FREE_SPIN_BONUSES_HISTORY_LIST]: false,
    [COMPONENTS_TYPES.RISK_FREE_BONUSES_HISTORY_LIST]: false
  });

  const isNoBonuses = useMemo(() => {
    return Object.values(isEmptyBonuses).every(Boolean);
  }, [isEmptyBonuses]);

  if (isNoBonuses) {
    return (
      <BonusHunterWrapper>
        <EmptyBonusList isHistory={true} />
      </BonusHunterWrapper>
    );
  }

  return (
    <BonusHunterWrapper>
      <Box direction="column" className={styles.wrapper}>
        <Box direction="column" className={styles.bonusesWrapper}>
          <BonusListGridWrapper>
            {bonusesComponents.map((component) => {
              const ListComponent = bonusesListsComponents[component?.type];

              return (
                <ListComponent
                  key={component?.type}
                  {...component?.config}
                  setIsEmptyList={() =>
                    setIsEmptyBonuses((state) => ({
                      ...state,
                      [component.type]: true
                    }))
                  }
                />
              );
            })}
          </BonusListGridWrapper>
        </Box>
      </Box>
    </BonusHunterWrapper>
  );
};
