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
  freeSpinAggregatedStatusesMap,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  OTHER_BONUS_TYPES
} from '../../constants';
import { useCrmBonusDetailsFetchCallback } from '../../hooks/useCrmBonusDetailsFetchCallback';
import { useFreeSpinBonusActions } from '../../hooks/useFreeSpinBonusActions';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { useFreeSpinBonus } from '../../store';

const FreeSpinBonusDetails = () => {
  const { f } = useI18n();
  const { casinoBonusDetails, casinoBonusList } = useGeneralRoutes();
  const [reloadCount, setReloadCount] = useState(1);
  const { bonusId } = useRouteParams(`${casinoBonusDetails}/:bonusId`);
  const { isFetchingDetails, loadBonusDetails } =
    useCrmBonusDetailsFetchCallback(bonusId, bonusTab.casino, casinoBonusList);
  const bonusDetails = useFreeSpinBonus();
  const {
    state,
    isActivation,
    bonusModelId,
    stateDesc,
    outputMaxTotal,
    outputBetTotal,
    freespinId: detailsBonusId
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

  const { acceptFreeSpin, isRequestProcessing } = useFreeSpinBonusActions({
    bonus: bonusDetails,
    onAccept: onAfterAccept,
    onWagerAccept: onAfterAccept
  });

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
          bonus_option: 'freespins',
          bonus_template_id: bonusModelId,
          bonus_source: 'crm',
          bonus_state: stateDesc,
          ...(outputMaxTotal && { amount_for_wager: Number(outputMaxTotal) }),
          ...(outputMaxTotal && {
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
      status={freeSpinAggregatedStatusesMap[state]}
      onAccept={acceptFreeSpin}
      isActivation={isActivation}
      isRequestProcessing={isRequestProcessing}
      isFetchingDetails={isFetchingDetails}
    />
  );
};

const WrappedFreeSpinBonusDetails = () => (
  <SelfExcludedWrapper>
    <BonusHunterWrapper>
      <FreeSpinBonusDetails />
    </BonusHunterWrapper>
  </SelfExcludedWrapper>
);

export default WrappedFreeSpinBonusDetails;
