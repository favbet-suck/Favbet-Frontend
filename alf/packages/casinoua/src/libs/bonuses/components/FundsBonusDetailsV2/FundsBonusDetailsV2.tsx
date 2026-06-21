import { MouseEvent, useCallback, useEffect, useState } from 'react';
import {
  ACTIVATION_CHECK_DELAY,
  bonusTab,
  fundsAggregatedStatusesMap,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  useCrmBonusDetailsFetchCallback,
  useFundsBonus,
  useFundsBonusActions
} from '@namespace/bonuses';
import { useComponentConfig, useGeneralRoutes } from '@namespace/cms';
import { BonusHunterWrapper } from '@namespace/common';
import { useTimeout } from '@namespace/helpers';
import { useHistory, useRouteParams } from '@namespace/router';
import { BonusBackHeader } from '../../common/BonusBackHeader';
import CrmBonusDetails from '../../common/CrmBonusDetails';
import { BONUS_CARD_COLORS } from '../../constants';

export const FundsBonusDetailsV2 = () => {
  const [reloadCount, setReloadCount] = useState(1);
  const { replace } = useHistory();
  const { fundsBonusDetails, bonusesV2All, fundsBonusList } =
    useGeneralRoutes();
  const { bonusId } = useRouteParams(`${fundsBonusDetails}/:bonusId`);
  const { isHeaderBackShow }: { isHeaderBackShow: boolean } =
    useComponentConfig();

  const { isFetchingDetails, loadBonusDetails } =
    useCrmBonusDetailsFetchCallback(bonusId, bonusTab.bonus, fundsBonusList);
  const bonusDetails = useFundsBonus();
  const { state, bonusName, isActivation } = bonusDetails;

  const onAfterAccept = useCallback(() => {
    loadBonusDetails();
  }, [loadBonusDetails]);

  const { acceptBonus, isRequestProcessing } = useFundsBonusActions(
    bonusDetails,
    onAfterAccept,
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
    } else {
      replace(bonusesV2All);
    }
  }, []);

  return (
    <>
      {isHeaderBackShow && !isFetchingDetails && (
        <BonusBackHeader title={bonusName} />
      )}
      <CrmBonusDetails
        isActivation={isActivation}
        bonus={bonusDetails}
        status={fundsAggregatedStatusesMap[state]}
        onAccept={(e: MouseEvent) => acceptBonus({ e })}
        isRequestProcessing={isRequestProcessing}
        isFetchingDetails={isFetchingDetails}
        cardColor={BONUS_CARD_COLORS.BLUE}
      />
    </>
  );
};

const WrappedFundsBonusDetails = () => (
  <BonusHunterWrapper>
    <FundsBonusDetailsV2 />
  </BonusHunterWrapper>
);

export default WrappedFundsBonusDetails;
