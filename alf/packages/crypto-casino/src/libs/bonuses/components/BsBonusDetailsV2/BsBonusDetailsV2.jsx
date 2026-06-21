import { useCallback, useEffect, useState } from 'react';
import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  bonusesActions,
  bonusSystemStates,
  useBonusTitle,
  useBsBonus,
  useBsBonusActions,
  useBsBonusDetailsFetchCallback,
  useConvertationConfig,
  useGetBonusesCounters,
  useIsBsWagerBonusActive
} from '@namespace/bonuses';
import { useConfig, useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { BonusHunterWrapper, ConfirmModal } from '@namespace/common';
import { useI18n, useLocation } from '@namespace/i18n';
import { useHistory, useRouteParams } from '@namespace/router';
import { useGetCurrentCurrency } from '@namespace/user/src/store';
import { useDepositRouteByCurrency } from '../../../payments/hooks';
import { BonusBackHeader } from '../../common/BonusBackHeader';
import { BsBonusDetailsCommon } from '../../common/BsBonusDetailsCommon';
import { BONUS_CARD_COLORS, PWS_WAGER_STATES } from '../../constants';
import { createBonusDetailsFormatter } from '../../utils/createBonusDetailsFormatter';

const { FETCH_WAGER_BONUSES } = bonusesActions;

const BsBonusDetailsV2 = ({ id }) => {
  const { t } = useI18n();
  const { bsBonusDetails, bonusesV2All } = useGeneralRoutes();
  const { bonusId } = useRouteParams(`${bsBonusDetails}/:bonusId`);
  const convertationConfig = useConvertationConfig();
  const { replace } = useHistory();
  const { pathname } = useLocation();

  const { isLoaded: isRatesLoaded } = convertationConfig;

  const { fetchBonusDetails, isFetchingDetails } =
    useBsBonusDetailsFetchCallback(bonusId);
  const isBsWagerActive = useIsBsWagerBonusActive();
  const bonusDetails = useBsBonus(undefined, {
    createBonusDetailsFormatter,
    pwsAdditionalWagerStates: PWS_WAGER_STATES,
    convertationConfig
  });

  const { config } = useConfig(id);
  const [isDisplayConfirmModal, setIsDisplayConfirmModal] = useState(false);
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();

  const userCurrency = useGetCurrentCurrency();

  const { isHeaderBackShow } = config;
  const { state } = bonusDetails;

  const formatedBonusName = useBonusTitle(bonusDetails);

  const fetchCounters = useGetBonusesCounters([
    ACCOUNTING_BONUS_TYPES.ALL,
    ACCOUNTING_BONUS_TYPES.REAL_MONEY,
    ACCOUNTING_BONUS_TYPES.FREE_SPIN,
    ...(isPreWagerBonusesEnabled ? [BONUS_SYSTEM_BONUS_TYPE] : [])
  ]);

  const onAfterAccept = () => {
    fetchCounters();
    FETCH_WAGER_BONUSES({
      isPreWagerBonusesEnabled
    });
    fetchBonusDetails();
  };

  const { getDepositRoute } = useDepositRouteByCurrency();

  const { isRequestProcessing, acceptBonus } = useBsBonusActions(
    bonusDetails,
    onAfterAccept,
    onAfterAccept,
    userCurrency
  );

  const onBonusAccept = useCallback(
    (e) => {
      e.stopPropagation();

      const depositRoute = getDepositRoute(bonusDetails?.currency);

      return isBsWagerActive && state === bonusSystemStates.PROPOSED
        ? setIsDisplayConfirmModal(true)
        : acceptBonus({ e, depositRoute });
    },
    [acceptBonus, state, isBsWagerActive, getDepositRoute, bonusDetails]
  );

  useEffect(() => {
    if (isRatesLoaded && bonusId) {
      fetchBonusDetails();
    }
  }, [fetchBonusDetails, isRatesLoaded]);

  useEffect(() => {
    if (!bonusId && pathname.includes(bsBonusDetails)) {
      replace(bonusesV2All);
    }
  }, [replace, bonusesV2All, bonusId, bsBonusDetails, pathname]);

  return (
    <>
      {isDisplayConfirmModal && (
        <ConfirmModal
          title={t('web.personaloffice.bonuses.notification.changebonus')}
          subtitle={t('web.personaloffice.bonuses.notification.changebonus2')}
          confirm={t('web.personaloffice.bonuses.button.changebonus.confirm')}
          close={t('web.personaloffice.bonuses.button.changebonus.close')}
          onConfirm={(e) => {
            acceptBonus({ e });
            setIsDisplayConfirmModal(false);
          }}
          onClose={(e) => {
            e.stopPropagation();
            setIsDisplayConfirmModal(false);
          }}
        />
      )}
      {isHeaderBackShow && !isFetchingDetails && (
        <BonusBackHeader title={formatedBonusName} />
      )}
      <BsBonusDetailsCommon
        bonusDetails={bonusDetails}
        isFetchingDetails={isFetchingDetails}
        onAccept={onBonusAccept}
        isRequestProcessing={isRequestProcessing}
        cardColor={BONUS_CARD_COLORS.BLUE}
      />
    </>
  );
};

const WrappedBsBonusDetails = ({ id }) => (
  <BonusHunterWrapper>
    <BsBonusDetailsV2 id={id} />
  </BonusHunterWrapper>
);

export default WrappedBsBonusDetails;
