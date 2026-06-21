import { FC, MouseEvent, useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { isUndefined } from 'lodash-es';
import { Box } from '@alf/uikit';
import {
  ACTIVATION_CHECK_DELAY,
  bonusTab,
  fundsAggregatedStatusesMap,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  NormalizedCrmFundsBonusType,
  useCrmBonusDetailsFetchCallback,
  useFundsBonus,
  useFundsBonusActions
} from '@namespace/bonuses';
import { useComponentConfig, useGeneralRoutes } from '@namespace/cms';
import { useTimeout } from '@namespace/helpers';
import { ErrorPage } from '../../../../components/ErrorPage';
import { BonusBackHeader } from '../../common/BonusBackHeader';
import CrmBonusDetails from '../../common/CrmBonusDetails';
import { BONUS_CARD_COLORS } from '../../constants';

import styles from './index.module.css';

type FundsCrmBonusDetailsType = {
  bonusId: string;
};

export const FundsCrmBonusDetails: FC<FundsCrmBonusDetailsType> = ({
  bonusId
}) => {
  const [reloadCount, setReloadCount] = useState(1);
  const [errorPagePortal, setErrorPagePortal] = useState<HTMLElement | null>(
    null
  );
  const { fundsBonusList } = useGeneralRoutes();
  const { isHeaderBackShow }: { isHeaderBackShow: boolean } =
    useComponentConfig();

  const { isFetchingDetails, loadBonusDetails } =
    useCrmBonusDetailsFetchCallback(bonusId, bonusTab.bonus, fundsBonusList);
  const bonusDetails = useFundsBonus();
  const { state, bonusName, isActivation, bonusModelId } = bonusDetails;

  useEffect(() => {
    setErrorPagePortal(document.getElementById('wrapper-page-id'));
  }, []);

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
      <CrmBonusDetails
        isActivation={isActivation}
        bonus={bonusDetails as NormalizedCrmFundsBonusType}
        status={fundsAggregatedStatusesMap[state]}
        onAccept={(e: MouseEvent) => acceptBonus({ e })}
        isRequestProcessing={isRequestProcessing}
        isFetchingDetails={isFetchingDetails}
        cardColor={BONUS_CARD_COLORS.BLUE}
      />
    </Box>
  );
};
