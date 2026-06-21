import { useState } from 'react';
import { Box } from '@alf/uikit';
import {
  COMPONENTS_TYPES,
  useComponentConfig,
  useOtherSettings
} from '@namespace/cms';
import { useLoadAllBonusCounters } from '../../hooks';
import { BonusHunterWrapper } from '../BonusHunterWrapper';
import { EmptyBonusList } from '../EmptyBonusList';
import FreeSpinBonusesListV2 from '../FreeSpinBonusesListV2';
import FreeSpinBonusesListV2Bff from '../FreeSpinBonusesListV2Bff';
import FundsBonusesListV2 from '../FundsBonusesListV2';
import FundsBonusesListV2Bff from '../FundsBonusesListV2Bff';
import { HistoryButton } from '../HistoryButton';
import { PromoCode } from '../PromoCode';

import styles from './index.module.css';

const bonusesListsComponents = {
  [COMPONENTS_TYPES.FUNDS_BONUSES_LIST]: FundsBonusesListV2,
  [COMPONENTS_TYPES.FREE_SPIN_BONUSES_LIST]: FreeSpinBonusesListV2
};
const bffBonusesListsComponents = {
  [COMPONENTS_TYPES.FUNDS_BONUSES_LIST]: FundsBonusesListV2Bff,
  [COMPONENTS_TYPES.FREE_SPIN_BONUSES_LIST]: FreeSpinBonusesListV2Bff
};

type BonusesComponentsType = {
  type: keyof typeof bonusesListsComponents;
  config: {
    title: string;
  };
};

export const BonusesV2Section = () => {
  const [isBonusFetched, setIsBonusFetched] = useState(false);
  const {
    bonusesComponents = []
  }: { bonusesComponents: BonusesComponentsType[] } = useComponentConfig();
  const otherSettings = useOtherSettings();
  const { isUseBffForBonuses = false } = otherSettings;
  const listComponentsMap = isUseBffForBonuses
    ? bffBonusesListsComponents
    : bonusesListsComponents;

  // need to know actual bonuses length instead of counters
  // because some bonuses exist without being included into counters
  const [bonusesEmptyState, setBonusesEmptyState] = useState({
    [COMPONENTS_TYPES.FUNDS_BONUSES_LIST]: false,
    [COMPONENTS_TYPES.FREE_SPIN_BONUSES_LIST]: false
  });
  const isNoBonuses = Object.values(bonusesEmptyState).every(Boolean);

  const setIsEmptyBonuses = (type: keyof typeof bonusesListsComponents) => {
    setBonusesEmptyState((prevState) => ({
      ...prevState,
      [type]: true
    }));
  };

  useLoadAllBonusCounters(isUseBffForBonuses);

  if (isNoBonuses) {
    return (
      <BonusHunterWrapper>
        <Box direction="column" className={styles.wrapper}>
          <PromoCode />
          <EmptyBonusList />
        </Box>
      </BonusHunterWrapper>
    );
  }

  return (
    <BonusHunterWrapper>
      <Box direction="column" className={styles.wrapper}>
        <PromoCode />
        {bonusesComponents.map((component) => {
          const ListComponent = listComponentsMap[component?.type];

          return (
            <ListComponent
              key={component?.type}
              {...component?.config}
              setIsBonusFetched={setIsBonusFetched}
              isBonusFetched={isBonusFetched}
              setIsEmptyBonusList={() => setIsEmptyBonuses(component?.type)}
            />
          );
        })}
        {isBonusFetched && (
          <HistoryButton title="web.account.bonuses.historyButtonLabel" />
        )}
      </Box>
    </BonusHunterWrapper>
  );
};
