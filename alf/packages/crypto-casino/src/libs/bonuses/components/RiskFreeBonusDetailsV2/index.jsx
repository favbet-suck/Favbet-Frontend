import { useCallback, useEffect, useState } from 'react';
import {
  ACCOUNTING_BONUS_TYPES,
  ACTIVATION_CHECK_DELAY,
  bonusTab,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  useCrmBonusDetailsFetchCallback,
  useRiskFreeBonusActions
} from '@namespace/bonuses';
import { riskFreeAggregatedStatusesMap } from '@namespace/bonuses/src/constants';
import { useGetBonusesCounters } from '@namespace/bonuses/src/hooks/useGetBonusesCounters';
import { useRiskFreeBonus } from '@namespace/bonuses/src/store';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { BonusHunterWrapper } from '@namespace/common';
import { useTimeout } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useHistory, useRouteParams } from '@namespace/router';
import { BonusBackHeader } from '../../common/BonusBackHeader';
import BonusDetails from '../../common/CrmBonusDetails';
import { BONUS_RISK_FREE_TYPES } from '../../constants';

const RiskFreeBonusDetails = ({ id }) => {
  const { riskFreeBonusDetails, riskFreeBonusList, bonusesV2All } =
    useGeneralRoutes();
  const [reloadCount, setReloadCount] = useState(1);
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
        type={BONUS_RISK_FREE_TYPES}
        hideWager={true}
      />
    </>
  );
};

export const WrappedRiskFreeBonusDetails = ({ id }) => (
  <BonusHunterWrapper>
    <RiskFreeBonusDetails id={id} />
  </BonusHunterWrapper>
);
