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
import {
  useComponentConfig,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { BonusHunterWrapper } from '@namespace/common';
import { useTimeout } from '@namespace/helpers';
import { useHistory, useRouteParams } from '@namespace/router';
import { BonusBackHeader } from '../../common/BonusBackHeader';
import BonusDetails from '../../common/CrmBonusDetails';
import { BONUS_CARD_COLORS } from '../../constants';

const { FETCH_WAGER_BONUSES } = bonusesActions;

const FreeSpinBonusDetails = () => {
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
  const { isHeaderBackShow }: { isHeaderBackShow: boolean } =
    useComponentConfig();

  const onAfterAccept = useCallback(() => {
    loadBonusDetails();
    FETCH_WAGER_BONUSES({ isPreWagerBonusesEnabled });
  }, [isPreWagerBonusesEnabled, loadBonusDetails]);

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

  useEffect(() => {
    if (bonusId) {
      loadBonusDetails();
      return;
    }
    replace(bonusesV2All);
  }, []);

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
      />
    </>
  );
};

const WrappedFreeSpinBonusDetails = () => (
  <BonusHunterWrapper>
    <FreeSpinBonusDetails />
  </BonusHunterWrapper>
);

export default WrappedFreeSpinBonusDetails;
