import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { isUndefined } from 'lodash-es';
import { Box } from '@alf/uikit';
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
import { ErrorPage } from '../../../../components/ErrorPage';
import { BonusBackHeader } from '../../common/BonusBackHeader';
import BonusDetails from '../../common/CrmBonusDetails';
import { BONUS_CARD_COLORS } from '../../constants';

import styles from './index.module.css';

const { FETCH_WAGER_BONUSES } = bonusesActions;

const FreeSpinBonusDetails = () => {
  const { casinoBonusDetails, casinoBonusList, bonusesV2All } =
    useGeneralRoutes();
  const [reloadCount, setReloadCount] = useState(1);
  const [errorPagePortal, setErrorPagePortal] = useState<HTMLElement | null>(
    null
  );
  const { bonusId } = useRouteParams(`${casinoBonusDetails}/:bonusId`);
  const { isFetchingDetails, loadBonusDetails } =
    useCrmBonusDetailsFetchCallback(bonusId, bonusTab.casino, casinoBonusList);
  const bonusDetails = useFreeSpinBonus();
  const { state, isActivation, bonusName, bonusModelId } = bonusDetails;
  const { replace } = useHistory();
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();
  const { isHeaderBackShow }: { isHeaderBackShow: boolean } =
    useComponentConfig();

  useEffect(() => {
    setErrorPagePortal(document.getElementById('wrapper-page-id'));
  }, []);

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

  if (!isFetchingDetails && isUndefined(state) && errorPagePortal) {
    return createPortal(
      <ErrorPage
        errorCode="404"
        classNames={{ pageWrapper: styles.bonusDetailsErrorPage }}
      />,
      errorPagePortal
    );
  }

  return (
    <Box direction="column" className={styles.bonusDetailsContainer}>
      {isHeaderBackShow && !isFetchingDetails && (
        <BonusBackHeader
          title={`content.bonus.template.name.${bonusModelId}`}
          bonusName={bonusName}
        />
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
    </Box>
  );
};

const WrappedFreeSpinBonusDetails = () => (
  <BonusHunterWrapper>
    <FreeSpinBonusDetails />
  </BonusHunterWrapper>
);

export default WrappedFreeSpinBonusDetails;
