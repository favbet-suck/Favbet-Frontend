import { useCallback, useEffect, useState } from 'react';
import {
  ACTIVATION_CHECK_DELAY,
  bonusTab,
  fundsAggregatedStatusesMap,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  useCrmBonusDetailsFetchCallback,
  useFundsBonus,
  useFundsBonusActions
} from '@namespace/bonuses';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useTimeout } from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { useHistory, useRouteParams } from '@namespace/router';
import { BonusBackHeader } from '../../common/BonusBackHeader';
import CrmBonusDetails from '../../common/CrmBonusDetails';
import { BONUS_CARD_COLORS } from '../../constants';

const FundsBonusDetailsV2 = ({ id }) => {
  const { language } = useI18n();
  const [reloadCount, setReloadCount] = useState(1);
  const { fundsBonusList, fundsBonusDetails, bonusesV2All } =
    useGeneralRoutes();
  const { config } = useConfig(id);
  const { isHeaderBackShow } = config;
  const { bonusId } = useRouteParams(`${fundsBonusDetails}/:bonusId`);
  const { replace } = useHistory();
  const { pathname } = useLocation();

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
    }
  }, [bonusId, loadBonusDetails, language]);

  useEffect(() => {
    if (!bonusId && pathname.includes(fundsBonusDetails)) {
      replace(bonusesV2All);
    }
  }, [bonusId, bonusesV2All, fundsBonusDetails, pathname, replace]);

  return (
    <>
      {isHeaderBackShow && !isFetchingDetails && (
        <BonusBackHeader title={bonusName} />
      )}
      <CrmBonusDetails
        bonus={bonusDetails}
        status={fundsAggregatedStatusesMap[state]}
        onAccept={(e) => acceptBonus({ e })}
        isRequestProcessing={isRequestProcessing}
        isFetchingDetails={isFetchingDetails}
        cardColor={BONUS_CARD_COLORS.BLUE}
        type={['casino', 'sportsbook']}
        hideWager={true}
      />
    </>
  );
};

export default FundsBonusDetailsV2;
