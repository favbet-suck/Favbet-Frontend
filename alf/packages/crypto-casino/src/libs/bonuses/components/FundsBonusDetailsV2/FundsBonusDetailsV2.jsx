import { useCallback, useEffect, useState } from 'react';
import {
  ACTIVATION_CHECK_DELAY,
  bonusTab,
  fundsAggregatedStatusesMap,
  getOutputBetType,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  useCrmBonusDetailsFetchCallback,
  useFundsBonus,
  useFundsBonusActions
} from '@namespace/bonuses';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { BonusHunterWrapper } from '@namespace/common';
import { useTimeout } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useHistory, useRouteParams } from '@namespace/router';
import { useGetCurrentCurrency } from '@namespace/user/src/store';
import { useDepositRouteByCurrency } from '../../../payments/hooks';
import { BonusBackHeader } from '../../common/BonusBackHeader';
import CrmBonusDetails from '../../common/CrmBonusDetails';
import { BONUS_CARD_COLORS, BONUS_LABELS_BY_BET_TYPE } from '../../constants';

export const FundsCrmBonusDetails = ({ id }) => {
  const [reloadCount, setReloadCount] = useState(1);
  const { fundsBonusList, bonusesV2All, fundsBonusDetails } =
    useGeneralRoutes();
  const { config } = useConfig(id);
  const { isHeaderBackShow } = config;
  const { bonusId } = useRouteParams(`${fundsBonusDetails}/:bonusId`);
  const { replace } = useHistory();
  const { pathname } = useLocation();

  const currency = useGetCurrentCurrency();

  const specificBonusData = {
    bonusCurrency: currency
  };

  const { isFetchingDetails, loadBonusDetails } =
    useCrmBonusDetailsFetchCallback(
      bonusId,
      bonusTab.bonus,
      fundsBonusList,
      specificBonusData
    );

  const bonusDetails = useFundsBonus();
  const { state, bonusName, isActivation, outputBetType } = bonusDetails;

  const bonusWagerType = getOutputBetType(outputBetType);
  const labels = BONUS_LABELS_BY_BET_TYPE[bonusWagerType] || undefined;

  const onAfterAccept = useCallback(() => {
    loadBonusDetails();
  }, [loadBonusDetails]);

  const { getDepositRoute } = useDepositRouteByCurrency();

  const { acceptBonus, isRequestProcessing } = useFundsBonusActions(
    bonusDetails,
    onAfterAccept,
    onAfterAccept
  );

  const handleAccept = useCallback(
    (event) => {
      const depositRoute = getDepositRoute(bonusDetails?.currency);

      acceptBonus({ e: event, depositRoute });
    },
    [acceptBonus, getDepositRoute, bonusDetails]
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
  }, []);

  useEffect(() => {
    if (!bonusId && pathname.includes(fundsBonusList)) {
      replace(bonusesV2All);
    }
  }, [replace, bonusesV2All, bonusId, fundsBonusList, pathname]);

  return (
    <>
      {isHeaderBackShow && !isFetchingDetails && (
        <BonusBackHeader title={bonusName} />
      )}
      <CrmBonusDetails
        bonus={bonusDetails}
        status={fundsAggregatedStatusesMap[state]}
        onAccept={handleAccept}
        isRequestProcessing={isRequestProcessing}
        isFetchingDetails={isFetchingDetails}
        cardColor={BONUS_CARD_COLORS.BLUE}
        type={labels}
      />
    </>
  );
};

const WrappedFundsBonusDetails = ({ id }) => (
  <BonusHunterWrapper>
    <FundsCrmBonusDetails id={id} />
  </BonusHunterWrapper>
);

export default WrappedFundsBonusDetails;
