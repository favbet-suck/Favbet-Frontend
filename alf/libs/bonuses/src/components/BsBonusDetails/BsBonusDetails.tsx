import { MouseEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import {
  useGeneralRoutes,
  useGetInHouseJackpotSettings,
  useOtherSettings
} from '@namespace/cms';
import {
  BonusHunterWrapper,
  ConfirmModal,
  SelfExcludedWrapper
} from '@namespace/common';
import {
  getSessionStorageValue,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { DATE_FORMATS_TYPES, useI18n } from '@namespace/i18n';
import { useRouteParams } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import { BsBonusDetailsCommon } from '../../common/BsBonusDetailsCommon';
import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  bonusSystemStates,
  OTHER_BONUS_TYPES
} from '../../constants';
import { useBsBonusActions } from '../../hooks/useBsBonusActions';
import { useBsBonusDetailsFetchCallback } from '../../hooks/useBsBonusDetailsFetchCallback';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { useBsBonus, useIsBsWagerBonusActive } from '../../store';

const BsBonusDetails = () => {
  const { t, f } = useI18n();
  const {
    bsBonusDetails,
    promosBonusesActive,
    allTypesBonusesList,
    allTypesBonusesHistory
  } = useGeneralRoutes();
  const { bonusId } = useRouteParams(`${bsBonusDetails}/:bonusId`);
  const { fetchBonusDetails, isFetchingDetails } =
    useBsBonusDetailsFetchCallback(bonusId);
  const isBsWagerActive = useIsBsWagerBonusActive();
  const [isDisplayConfirmModal, setIsDisplayConfirmModal] = useState(false);
  const bonusDetails = useBsBonus();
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
    fetchBonusDetails();
    fetchCounters();
  }, [fetchCounters, fetchBonusDetails]);

  const { isRequestProcessing, acceptBonus } = useBsBonusActions(
    bonusDetails,
    onAfterAccept,
    onAfterAccept
  );
  const logAmplitude = useLogAmplitude();
  const registrationDate = useUserStore('registrationDate');
  const formattedRegistrationDate = f
    .getDateTime({ date: registrationDate?.replace('Z', '') }) // time on UTC-0
    .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME);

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

  const {
    state,
    bonusModelId,
    wageredPercent,
    amountForWager,
    bonusId: detailsBonusId
  } = bonusDetails;

  const onBonusAccept = useCallback(
    (e: MouseEvent) => {
      e.stopPropagation();
      return isBsWagerActive && state === bonusSystemStates.PROPOSED
        ? setIsDisplayConfirmModal(true)
        : acceptBonus({ e });
    },
    [acceptBonus, state, isBsWagerActive]
  );

  useEffect(() => {
    if (bonusId) {
      fetchBonusDetails();
    }
  }, []);

  useEffect(() => {
    if (detailsBonusId) {
      logAmplitude({
        actionName: LOG_ACTIONS.BONUS_DETAILS_OPEN,
        attributes: {
          bonus_option: 'funds',
          bonus_template_id: bonusModelId,
          bonus_source: 'bonus_system',
          bonus_state: state,
          amount_for_wager: amountForWager,
          wagered_percent: wageredPercent,
          registration_date: formattedRegistrationDate,
          entry_point: amplitudeEntryPoint
        }
      });
    }
  }, [detailsBonusId]);

  return (
    <>
      {isDisplayConfirmModal && (
        <ConfirmModal
          title={t('web.personaloffice.bonuses.notification.changebonus')}
          subtitle={t('web.personaloffice.bonuses.notification.changebonus2')}
          confirm={t('web.personaloffice.bonuses.button.changebonus.confirm')}
          close={t('web.personaloffice.bonuses.button.changebonus.close')}
          onConfirm={(e: MouseEvent) => {
            acceptBonus({ e });
            setIsDisplayConfirmModal(false);
          }}
          onClose={(e: MouseEvent) => {
            e.stopPropagation();
            setIsDisplayConfirmModal(false);
          }}
        />
      )}
      <BsBonusDetailsCommon
        bonusDetails={bonusDetails}
        isFetchingDetails={isFetchingDetails}
        onAccept={onBonusAccept}
        isRequestProcessing={isRequestProcessing}
      />
    </>
  );
};

const WrappedBsBonusDetails = () => (
  <SelfExcludedWrapper>
    <BonusHunterWrapper>
      <BsBonusDetails />
    </BonusHunterWrapper>
  </SelfExcludedWrapper>
);

export default WrappedBsBonusDetails;
