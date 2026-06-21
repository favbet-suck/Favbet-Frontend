import { useCallback, useMemo } from 'react';
import { useLocation } from 'react-router';
import { useGeneralRoutes } from '@namespace/cms';
import { calcCoef } from '@namespace/common/src/hooks/useOutcomeCalculation/utils';
import { useDeviceStore } from '@namespace/device';
import { useHistory } from '@namespace/router';
import { useCoefTypeStore } from '@namespace/user/src/storeCoefType';
import { useWidgetStore } from '@namespace/widget';
import { BET_TYPES } from '../../../../../../../../constants';
import { getMultiSystemVariants } from '../../../../../../../../utils/getMultiSystemVariants';
import { getTotalOdds } from '../../../../../../../../utils/getTotalOdds';
import { BetHeaderClassNames, BetsHistoryCard } from '../../../../../../types';
import { HeaderDesktop } from './components/HeaderDesktop';
import { HeaderMobile } from './components/HeaderMobile';

type HeaderProps = {
  betData: BetsHistoryCard;
  enableCashout?: boolean;
  classNames?: BetHeaderClassNames;
};

export const Header = ({
  betData,
  enableCashout,
  classNames = {}
}: HeaderProps) => {
  const { isDesktop } = useDeviceStore();
  const coefType = useCoefTypeStore('coefType');
  const {
    outcomes,
    elements,
    cardcontainerCcType,
    expressEventsCount,
    eventsCount,
    listOfVariants,
    cardCoef,
    cardId
  } = betData;
  const betOutcomes = useMemo(
    () => outcomes ?? elements ?? [],
    [outcomes, elements]
  );

  const summaryCoefficient = useMemo(
    () => getTotalOdds(betOutcomes, Number(cardCoef)),
    [betOutcomes, cardCoef]
  );

  const betsCombinationTitle = useMemo(() => {
    if (betOutcomes.length > 1) {
      if (cardcontainerCcType === BET_TYPES.SYSTEM) {
        return `${expressEventsCount}/${eventsCount}`;
      }
      if (cardcontainerCcType === BET_TYPES.MULTI_SYSTEM) {
        const fixedCount = betOutcomes.filter(({ fixed }) => fixed).length;
        return getMultiSystemVariants(
          eventsCount ?? 0,
          fixedCount,
          listOfVariants
        ).join(', ');
      }

      return calcCoef(coefType, summaryCoefficient.toFixed(2));
    }

    return '';
  }, [
    betOutcomes,
    cardcontainerCcType,
    summaryCoefficient,
    coefType,
    expressEventsCount,
    eventsCount,
    listOfVariants
  ]);

  const isBetHistoryPage = useWidgetStore('isBetHistoryPage');
  const { betDetails } = useGeneralRoutes();
  const { search } = useLocation();
  const { replace, push } = useHistory();

  const goToBetDetails = useCallback(() => {
    if (isBetHistoryPage) {
      replace(`${betDetails}/${cardId}`, {
        search
      });
    } else {
      push(`${betDetails}/${cardId}`);
    }
  }, [isBetHistoryPage, replace, betDetails, cardId, search, push]);

  const HeaderComponent = isDesktop ? HeaderDesktop : HeaderMobile;

  return (
    <HeaderComponent
      classNames={classNames}
      enableCashout={enableCashout}
      betsCombinationTitle={betsCombinationTitle}
      betData={betData}
      goToBetDetails={goToBetDetails}
    />
  );
};
