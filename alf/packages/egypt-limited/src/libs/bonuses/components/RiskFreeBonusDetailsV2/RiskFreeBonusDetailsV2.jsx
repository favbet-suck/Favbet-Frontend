import { useCallback, useEffect, useState } from 'react';
import {
  ACCOUNTING_BONUS_TYPES,
  ACTIVATION_CHECK_DELAY,
  bonusTab,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  riskFreeAggregatedStatusesMap,
  useCrmBonusDetailsFetchCallback,
  useGetBonusesCounters,
  useRiskFreeBonus,
  useRiskFreeBonusActions
} from '@namespace/bonuses';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useTimeout } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useHistory, useRouteParams } from '@namespace/router';
import { BonusBackHeader } from '../../common/BonusBackHeader';
import BonusDetails from '../../common/CrmBonusDetails';
import { BONUS_CARD_COLORS } from '../../constants';

const RiskFreeBonusDetails = ({ id }) => {
  const [reloadCount, setReloadCount] = useState(1);

  const { riskFreeBonusDetails, riskFreeBonusList, bonusesV2All } =
    useGeneralRoutes();

  const { bonusId } = useRouteParams(`${riskFreeBonusDetails}/:bonusId`);
  const { isFetchingDetails, loadBonusDetails } =
    useCrmBonusDetailsFetchCallback(
      bonusId,
      bonusTab.riskFree,
      riskFreeBonusList
    );
  const bonusDetails = useRiskFreeBonus();
  const { state, isActivation, bonusName } = bonusDetails;
  const { replace } = useHistory();
  const { config } = useConfig(id);

  const { isHeaderBackShow } = config;

  const fetchCounters = useGetBonusesCounters([
    ACCOUNTING_BONUS_TYPES.RISK_FREE
  ]);

  const onAfterAccept = useCallback(() => {
    loadBonusDetails();
    fetchCounters();
  }, [loadBonusDetails]);

  const { handleClick, isRequestProcessing } = useRiskFreeBonusActions(
    bonusDetails,
    onAfterAccept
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

  const { pathname } = useLocation();

  useEffect(() => {
    if (!bonusId && pathname.includes(riskFreeBonusDetails)) {
      replace(bonusesV2All);
    }
  }, [replace, bonusesV2All, bonusId]);

  return (
    <>
      {isHeaderBackShow && !isFetchingDetails && (
        <BonusBackHeader title={bonusName} />
      )}
      <BonusDetails
        bonus={bonusDetails}
        status={riskFreeAggregatedStatusesMap[state]}
        onAccept={handleClick}
        isActivation={isActivation}
        isRequestProcessing={isRequestProcessing}
        isFetchingDetails={isFetchingDetails}
        cardColor={BONUS_CARD_COLORS.ORANGE}
        hideWager={true}
      />
    </>
  );
};

export default RiskFreeBonusDetails;
