import { useMemo, useState } from 'react';
import { Box } from '@alf/uikit';
import {
  COMPONENTS_TYPES,
  useComponentConfig,
  useOtherSettings
} from '@namespace/cms';
import { BonusHunterWrapper } from '../BonusHunterWrapper';
import { EmptyBonusList } from '../EmptyBonusList';
import FreeSpinBonusesHistoryListV2 from '../FreeSpinBonusesHistoryListV2';
import FreeSpinBonusesHistoryListV2Bff from '../FreeSpinBonusesHistoryListV2Bff';
import FundsBonusesHistoryListV2 from '../FundsBonusesHistoryListV2';
import FundsBonusesHistoryListV2Bff from '../FundsBonusesHistoryListV2Bff';

const bonusesListsComponents = {
  [COMPONENTS_TYPES.FUNDS_BONUSES_HISTORY_LIST]: FundsBonusesHistoryListV2,
  [COMPONENTS_TYPES.FREE_SPIN_BONUSES_HISTORY_LIST]:
    FreeSpinBonusesHistoryListV2
};

const bffBonusesListsComponents = {
  [COMPONENTS_TYPES.FUNDS_BONUSES_HISTORY_LIST]: FundsBonusesHistoryListV2Bff,
  [COMPONENTS_TYPES.FREE_SPIN_BONUSES_HISTORY_LIST]:
    FreeSpinBonusesHistoryListV2Bff
};

type BonusesComponentsType = {
  type: keyof typeof bonusesListsComponents;
  config: {
    title: string;
  };
};

export const BonusesV2HistorySection = () => {
  const {
    bonusesComponents = []
  }: { bonusesComponents: BonusesComponentsType[] } = useComponentConfig();
  const otherSettings = useOtherSettings();
  const { isUseBffForBonuses = false } = otherSettings;

  const [isEmptyBonuses, setIsEmptyBonuses] = useState({
    [COMPONENTS_TYPES.FUNDS_BONUSES_HISTORY_LIST]: false,
    [COMPONENTS_TYPES.FREE_SPIN_BONUSES_HISTORY_LIST]: false
  });

  const listComponentsMap = isUseBffForBonuses
    ? bffBonusesListsComponents
    : bonusesListsComponents;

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
      <Box direction="column">
        {bonusesComponents.map((component) => {
          const ListComponent = listComponentsMap[component?.type];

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
      </Box>
    </BonusHunterWrapper>
  );
};
