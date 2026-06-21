import { useCallback, useEffect, useMemo, useState } from 'react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import {
  useGeneralRoutes,
  useGetInHouseJackpotSettings,
  useOtherSettings
} from '@namespace/cms';
import { BonusHunterWrapper, SelfExcludedWrapper } from '@namespace/common';
import {
  getSessionStorageValue,
  SESSION_STORAGE_KEYS,
  useTimeout
} from '@namespace/helpers';
import { DATE_FORMATS_TYPES, useI18n } from '@namespace/i18n';
import { useRouteParams } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import { CrmBonusDetails } from '../../common/CrmBonusDetails';
import {
  ACCOUNTING_BONUS_TYPES,
  ACTIVATION_CHECK_DELAY,
  BONUS_SYSTEM_BONUS_TYPE,
  bonusTab,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  OTHER_BONUS_TYPES,
  riskFreeAggregatedStatusesMap
} from '../../constants';
import { useCrmBonusDetailsFetchCallback } from '../../hooks/useCrmBonusDetailsFetchCallback';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { useRiskFreeBonusActions } from '../../hooks/useRiskFreeBonusActions';
import { useRiskFreeBonus } from '../../store';

const RiskFreeBonusDetails = () => {
  const { f } = useI18n();
  const [reloadCount, setReloadCount] = useState(1);
  const { riskFreeBonusDetails, riskFreeBonusList } = useGeneralRoutes();
  const { bonusId } = useRouteParams(`${riskFreeBonusDetails}/:bonusId`);
  const { isFetchingDetails, loadBonusDetails } =
    useCrmBonusDetailsFetchCallback(
      bonusId,
      bonusTab.riskFree,
      riskFreeBonusList
    );
  const bonusDetails = useRiskFreeBonus();
  const {
    state,
    isActivation,
    bonusModelId,
    stateDesc,
    bonusId: detailsBonusId
  } = bonusDetails;
  const logAmplitude = useLogAmplitude();
  const registrationDate = useUserStore('registrationDate');
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();
  const { isJackpotBonusTabEnabled } = useGetInHouseJackpotSettings();
  const formattedRegistrationDate = f
    .getDateTime({ date: registrationDate?.replace('Z', '') }) // time on UTC-0
    .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME);

  const fetchCounters = useGetBonusesCounters([
    ACCOUNTING_BONUS_TYPES.ALL,
    ACCOUNTING_BONUS_TYPES.RISK_FREE,
    ACCOUNTING_BONUS_TYPES.REAL_MONEY,
    ACCOUNTING_BONUS_TYPES.FREE_SPIN,
    ...(isPreWagerBonusesEnabled ? [BONUS_SYSTEM_BONUS_TYPE] : []),
    ...(isJackpotBonusTabEnabled ? [OTHER_BONUS_TYPES.JACKPOT_WINS] : [])
  ]);

  const onAfterAccept = useCallback(() => {
    loadBonusDetails();
    fetchCounters();
  }, [fetchCounters, loadBonusDetails]);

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

  const { promosBonusesActive, allTypesBonusesList, allTypesBonusesHistory } =
    useGeneralRoutes();
  const prevPathname = getSessionStorageValue(
    SESSION_STORAGE_KEYS.PREV_PATHNAME,
    ''
  );

  const amplitudeEntryPoint = useMemo(() => {
    switch (prevPathname) {
      case `${promosBonusesActive}/`:
        return 'promotions_bonuses_active';

      case `${allTypesBonusesList}/`:
      case `${allTypesBonusesHistory}/`:
        return 'profile';

      default:
        return 'promotions_bonuses_available';
    }
  }, [
    allTypesBonusesHistory,
    allTypesBonusesList,
    prevPathname,
    promosBonusesActive
  ]);

  useEffect(() => {
    if (bonusId) {
      loadBonusDetails();
    }
  }, []);

  useEffect(() => {
    if (detailsBonusId) {
      logAmplitude({
        actionName: LOG_ACTIONS.BONUS_DETAILS_OPEN,
        attributes: {
          bonus_option: 'riskfree',
          bonus_template_id: bonusModelId,
          bonus_source: 'crm',
          bonus_state: stateDesc,
          registration_date: formattedRegistrationDate,
          entry_point: amplitudeEntryPoint
        }
      });
    }
  }, [detailsBonusId]);

  return (
    <CrmBonusDetails
      bonus={bonusDetails}
      status={riskFreeAggregatedStatusesMap[state]}
      onAccept={handleClick}
      isActivation={isActivation}
      isRequestProcessing={isRequestProcessing}
      isFetchingDetails={isFetchingDetails}
    />
  );
};

const WrappedRiskFreeBonusDetails = () => (
  <SelfExcludedWrapper>
    <BonusHunterWrapper>
      <RiskFreeBonusDetails />
    </BonusHunterWrapper>
  </SelfExcludedWrapper>
);

export default WrappedRiskFreeBonusDetails;
