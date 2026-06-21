import { useCallback, useEffect, useState } from 'react';
import {
  ACTIVATION_CHECK_DELAY,
  bonusesActions,
  bonusTab,
  freeSpinAggregatedStatusesMap,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  useCrmBonusDetailsFetchCallback,
  useFreeSpinBonus,
  useFreeSpinBonusActions
} from '@namespace/bonuses';
import { useConfig, useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { BonusHunterWrapper } from '@namespace/common';
import { useTimeout } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useHistory, useRouteParams } from '@namespace/router';
import { useDepositRouteByCurrency } from '../../../payments/hooks';
import { BonusBackHeader } from '../../common/BonusBackHeader';
import BonusDetails from '../../common/CrmBonusDetails';
import { BONUS_CARD_COLORS, BONUS_FREESPIN_TYPES } from '../../constants';
import { useFreeSpinBonusDetails } from '../../hooks/useFreeSpinBonusDetails';

const { FETCH_WAGER_BONUSES } = bonusesActions;

const FreeSpinBonusDetails = ({ id }) => {
  const { casinoBonusDetails, casinoBonusList, bonusesV2All } =
    useGeneralRoutes();
  const [reloadCount, setReloadCount] = useState(1);
  const { bonusId } = useRouteParams(`${casinoBonusDetails}/:bonusId`);
  const { isFetchingDetails, loadBonusDetails } =
    useCrmBonusDetailsFetchCallback(bonusId, bonusTab.casino, casinoBonusList);
  const bonusDetails = useFreeSpinBonus();
  const { state, isActivation, bonusName } = bonusDetails;
  const { replace } = useHistory();
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();
  const { config } = useConfig(id);

  const { isHeaderBackShow } = config;

  const onAfterAccept = useCallback(() => {
    loadBonusDetails();
    FETCH_WAGER_BONUSES({ isPreWagerBonusesEnabled });
  }, [isPreWagerBonusesEnabled, loadBonusDetails]);

  const { getDepositRoute } = useDepositRouteByCurrency();

  const { acceptFreeSpin, isRequestProcessing } = useFreeSpinBonusActions({
    bonus: bonusDetails,
    onAccept: onAfterAccept,
    onWagerAccept: onAfterAccept,
    isPlayModeInSearch: false
  });

  const handleAccept = useCallback(
    (event) => {
      const depositRoute = getDepositRoute(bonusDetails?.currency);

      acceptFreeSpin(event, depositRoute);
    },
    [acceptFreeSpin, getDepositRoute, bonusDetails]
  );

  const onCheckActivation = useCallback(() => {
    setReloadCount((prev) => prev + 1);
    loadBonusDetails();
  }, [loadBonusDetails]);

  const { detailsList } = useFreeSpinBonusDetails({
    bonus: bonusDetails
  });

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
    if (!bonusId && pathname.includes(casinoBonusDetails)) {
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
        preparedBonusDetails={detailsList}
        status={freeSpinAggregatedStatusesMap[state]}
        onAccept={handleAccept}
        isActivation={isActivation}
        isRequestProcessing={isRequestProcessing}
        isFetchingDetails={isFetchingDetails}
        cardColor={BONUS_CARD_COLORS.ORANGE}
        type={BONUS_FREESPIN_TYPES}
      />
    </>
  );
};

const WrappedFreeSpinBonusDetails = ({ id }) => (
  <BonusHunterWrapper>
    <FreeSpinBonusDetails id={id} />
  </BonusHunterWrapper>
);

export default WrappedFreeSpinBonusDetails;
