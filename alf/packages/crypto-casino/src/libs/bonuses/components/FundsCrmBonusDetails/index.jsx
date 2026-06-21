import { useCallback, useEffect, useState } from 'react';
import {
  ACTIVATION_CHECK_DELAY,
  bonusTab,
  fundsAggregatedStatusesMap,
  getOutputBetType,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  useCrmBonusDetailsFetchCallback,
  useFundsBonus,
  useFundsBonusActions
} from '@namespace/bonuses';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useTimeout } from '@namespace/helpers';
import { useGetCurrentCurrency } from '@namespace/user/src/store';
import { useDepositRouteByCurrency } from '../../../payments/hooks';
import { BonusBackHeader } from '../../common/BonusBackHeader';
import CrmBonusDetails from '../../common/CrmBonusDetails';
import { BONUS_CARD_COLORS, BONUS_LABELS_BY_BET_TYPE } from '../../constants';

export const FundsCrmBonusDetails = ({ bonusId, id }) => {
  const [reloadCount, setReloadCount] = useState(1);
  const { fundsBonusList } = useGeneralRoutes();
  const { config } = useConfig(id);
  const { isHeaderBackShow } = config;

  const currency = useGetCurrentCurrency();

  const specificBonusData = {
    bonusCurrency: currency
  };

  const { isFetchingDetails, loadBonusDetails } =
    useCrmBonusDetailsFetchCallback(
      bonusId,
      bonusTab.bonus,
      fundsBonusList,
      specificBonusData
    );

  const bonusDetails = useFundsBonus();
  const { state, bonusName, isActivation, outputBetType } = bonusDetails;

  const bonusWagerType = getOutputBetType(outputBetType);
  const labels = BONUS_LABELS_BY_BET_TYPE[bonusWagerType] || undefined;

  const onAfterAccept = useCallback(() => {
    loadBonusDetails();
  }, [loadBonusDetails]);

  const { getDepositRoute } = useDepositRouteByCurrency();

  const { acceptBonus, isRequestProcessing } = useFundsBonusActions(
    bonusDetails,
    onAfterAccept,
    onAfterAccept
  );

  const handleAccept = useCallback(
    (e) => {
      const depositRoute = getDepositRoute(bonusDetails?.currency);

      acceptBonus({ e, depositRoute });
    },
    [acceptBonus, getDepositRoute, bonusDetails]
  );

  const onCheckActivation = useCallback(() => {
    setReloadCount((prev) => prev + 1);
    loadBonusDetails();
  }, [loadBonusDetails]);

  useTimeout(
    onCheckActivation,
    !isActivation || reloadCount > MAX_ACTIVATION_CHECK_ATTEMPT
      ? null
      : ACTIVATION_CHECK_DELAY * reloadCount
  );

  useEffect(() => {
    if (bonusId) {
      loadBonusDetails();
    }
  }, []);

  return (
    <>
      {isHeaderBackShow && !isFetchingDetails && (
        <BonusBackHeader title={bonusName} />
      )}
      <CrmBonusDetails
        bonus={bonusDetails}
        status={fundsAggregatedStatusesMap[state]}
        onAccept={handleAccept}
        isRequestProcessing={isRequestProcessing}
        isFetchingDetails={isFetchingDetails}
        cardColor={BONUS_CARD_COLORS.BLUE}
        type={labels}
      />
    </>
  );
};
