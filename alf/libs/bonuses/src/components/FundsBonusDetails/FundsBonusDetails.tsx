import { MouseEvent, useCallback, useEffect, useMemo, useState } from 'react';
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
  fundsAggregatedStatusesMap,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  OTHER_BONUS_TYPES
} from '../../constants';
import { useCrmBonusDetailsFetchCallback } from '../../hooks/useCrmBonusDetailsFetchCallback';
import { useFundsBonusActions } from '../../hooks/useFundsBonusActions';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { useFundsBonus } from '../../store';

const FundsBonusDetails = () => {
  const [reloadCount, setReloadCount] = useState(1);
  const { fundsBonusDetails, fundsBonusList } = useGeneralRoutes();
  const { bonusId } = useRouteParams(`${fundsBonusDetails}/:bonusId`);
  const { f } = useI18n();
  const { isFetchingDetails, loadBonusDetails } =
    useCrmBonusDetailsFetchCallback(bonusId, bonusTab.bonus, fundsBonusList);
  const bonusDetails = useFundsBonus();
  const {
    state,
    isActivation,
    bonusModelId,
    stateDesc,
    isCashback,
    outputBetTotal,
    outputMaxTotal,
    bonusId: detailsBonusId
  } = bonusDetails;
  const logAmplitude = useLogAmplitude();
  const registrationDate = useUserStore('registrationDate');
  const formattedRegistrationDate = f
    .getDateTime({ date: registrationDate?.replace('Z', '') }) // time on UTC-0
    .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME);
  const { isJackpotBonusTabEnabled } = useGetInHouseJackpotSettings();
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();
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

  const { acceptBonus, isRequestProcessing } = useFundsBonusActions(
    bonusDetails,
    onAfterAccept,
    onAfterAccept
  );

  const onCheckActivation = useCallback(() => {
    setReloadCount((prev) => prev + 1);
    loadBonusDetails();
  }, [loadBonusDetails]);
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
  }, [bonusId]);

  useEffect(() => {
    if (detailsBonusId) {
      logAmplitude({
        actionName: LOG_ACTIONS.BONUS_DETAILS_OPEN,
        attributes: {
          bonus_option: 'funds',
          bonus_template_id: bonusModelId,
          bonus_source: 'crm',
          bonus_state: stateDesc,
          ...(!isCashback && { amount_for_wager: Number(outputMaxTotal) }),
          ...(!isCashback && {
            wagered_percent:
              Number(outputMaxTotal) === 0
                ? 0
                : Math.floor((outputBetTotal / Number(outputMaxTotal)) * 100)
          }),
          registration_date: formattedRegistrationDate,
          entry_point: amplitudeEntryPoint
        }
      });
    }
  }, [detailsBonusId]);

  return (
    <CrmBonusDetails
      bonus={bonusDetails}
      status={fundsAggregatedStatusesMap[state]}
      onAccept={(e: MouseEvent) => acceptBonus({ e })}
      isRequestProcessing={isRequestProcessing}
      isFetchingDetails={isFetchingDetails}
    />
  );
};

const WrappedFundsBonusDetails = () => (
  <SelfExcludedWrapper>
    <BonusHunterWrapper>
      <FundsBonusDetails />
    </BonusHunterWrapper>
  </SelfExcludedWrapper>
);

export default WrappedFundsBonusDetails;
