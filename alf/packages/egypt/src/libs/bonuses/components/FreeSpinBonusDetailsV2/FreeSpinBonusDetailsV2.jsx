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
import { useTimeout } from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { useHistory, useRouteParams } from '@namespace/router';
import { BonusBackHeader } from '../../common/BonusBackHeader';
import BonusDetails from '../../common/CrmBonusDetails';
import { BONUS_CARD_COLORS, BONUS_FREESPIN_TYPES } from '../../constants';

const { FETCH_WAGER_BONUSES } = bonusesActions;

const FreeSpinBonusDetails = ({ id }) => {
  const { language } = useI18n();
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

  const { acceptFreeSpin, isRequestProcessing } = useFreeSpinBonusActions({
    bonus: bonusDetails,
    onAccept: onAfterAccept,
    onWagerAccept: onAfterAccept,
    isPlayModeInSearch: true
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

  useEffect(() => {
    if (bonusId) {
      loadBonusDetails();
    }
  }, [language]);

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
        status={freeSpinAggregatedStatusesMap[state]}
        onAccept={acceptFreeSpin}
        isActivation={isActivation}
        isRequestProcessing={isRequestProcessing}
        isFetchingDetails={isFetchingDetails}
        cardColor={BONUS_CARD_COLORS.ORANGE}
        type={BONUS_FREESPIN_TYPES}
      />
    </>
  );
};

export default FreeSpinBonusDetails;
