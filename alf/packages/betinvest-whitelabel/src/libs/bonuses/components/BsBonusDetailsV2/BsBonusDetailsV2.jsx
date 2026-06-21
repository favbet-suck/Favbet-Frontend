import { useCallback, useEffect, useState } from 'react';
import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  bonusesActions,
  bonusSystemStates,
  useBsBonus,
  useBsBonusDetailsFetchCallback,
  useFundsBonusActions,
  useGetBonusesCounters,
  useIsBsWagerBonusActive
} from '@namespace/bonuses';
import { useConfig, useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { ConfirmModal } from '@namespace/common';
import { useI18n, useLocation } from '@namespace/i18n';
import { useHistory, useRouteParams } from '@namespace/router';
import { BonusBackHeader } from '../../common/BonusBackHeader';
import { BsBonusDetailsCommon } from '../../common/BsBonusDetailsCommon';
import { BONUS_CARD_COLORS } from '../../constants';

const { FETCH_WAGER_BONUSES } = bonusesActions;

const BsBonusDetailsV2 = ({ id }) => {
  const { t } = useI18n();
  const { bonusesV2All, bsBonusDetails } = useGeneralRoutes();
  const { replace } = useHistory();
  const { pathname } = useLocation();
  const { bonusId } = useRouteParams(`${bsBonusDetails}/:bonusId`);
  const { fetchBonusDetails, isFetchingDetails } =
    useBsBonusDetailsFetchCallback(bonusId);
  const isBsWagerActive = useIsBsWagerBonusActive();
  const bonusDetails = useBsBonus();
  const { config } = useConfig(id);
  const [isDisplayConfirmModal, setIsDisplayConfirmModal] = useState(false);
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();

  const { isHeaderBackShow } = config;
  const { state, bonusName } = bonusDetails;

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

  const { isRequestProcessing, acceptBonus } = useFundsBonusActions(
    bonusDetails,
    onAfterAccept,
    onAfterAccept
  );

  const onBonusAccept = useCallback(
    (e) => {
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
  }, [fetchBonusDetails]);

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
        <BonusBackHeader title={bonusName} />
      )}
      <BsBonusDetailsCommon
        bonusDetails={bonusDetails}
        isFetchingDetails={isFetchingDetails}
        onAccept={onBonusAccept}
        isRequestProcessing={isRequestProcessing}
        cardColor={BONUS_CARD_COLORS.BLUE}
        type={['casino', 'sportsbook']}
      />
    </>
  );
};

export default BsBonusDetailsV2;
