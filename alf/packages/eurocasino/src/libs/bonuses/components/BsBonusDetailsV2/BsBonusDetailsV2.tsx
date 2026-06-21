import { MouseEvent, useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { isUndefined } from 'lodash-es';
import { Box } from '@alf/uikit';
import {
  BONUS_TYPE,
  bonusSystemStates,
  DoubleNormalizedBsBonusType,
  PWS_BONUS_TYPE,
  useBsBonus,
  useBsBonusActions,
  useBsBonusDetailsFetchCallback,
  useIsBsWagerBonusActive
} from '@namespace/bonuses';
import { useComponentConfig, useGeneralRoutes } from '@namespace/cms';
import { BonusHunterWrapper, ConfirmModal } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useHistory, useRouteParams } from '@namespace/router';
import { ErrorPage } from '../../../../components/ErrorPage';
import { BonusBackHeader } from '../../common/BonusBackHeader';
import { BsBonusDetailsCommon } from '../../common/BsBonusDetailsCommon';
import { BONUS_CARD_COLORS } from '../../constants';

import styles from '../FundsCrmBonusDetails/index.module.css';

const BsBonusDetailsV2 = () => {
  const { t } = useI18n();
  const { bsBonusDetails, bonusesV2All } = useGeneralRoutes();
  const { bonusId } = useRouteParams(`${bsBonusDetails}/:bonusId`);
  const { fetchBonusDetails, isFetchingDetails } =
    useBsBonusDetailsFetchCallback(bonusId);
  const isBsWagerActive = useIsBsWagerBonusActive();
  const { replace } = useHistory();

  // FYI: passing undefined as bonusId to useFundsBonus because of some magic logic inside useFundsBonus hook based on bonusId availability
  const bonusDetails = useBsBonus(undefined, {
    isShowFreeSpinsCountForPws: true,
    isWagerAmountBeforeGameNameForPws: true,
    isShowZeroTotalWagerForCompletedPws: true
  });

  const { isHeaderBackShow }: { isHeaderBackShow: boolean } =
    useComponentConfig();
  const [isDisplayConfirmModal, setIsDisplayConfirmModal] = useState(false);
  const [errorPagePortal, setErrorPagePortal] = useState<HTMLElement | null>(
    null
  );

  const { state, bonusName, fullBonusType, bonusType, campaignId } =
    bonusDetails;

  // TODO: fyi: pws is a free spin bonus but implemented as funds bonus in core bonuses lib
  const isActuallyPwsBonus =
    fullBonusType === BONUS_TYPE.BS_PWS || bonusType === PWS_BONUS_TYPE;

  useEffect(() => {
    setErrorPagePortal(document.getElementById('wrapper-page-id'));
  }, []);

  const { isRequestProcessing, acceptBonus } = useBsBonusActions(
    bonusDetails,
    fetchBonusDetails,
    fetchBonusDetails
  );

  const onBonusAccept = useCallback(
    (e: MouseEvent) => {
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
    } else {
      replace(bonusesV2All);
    }
  }, []);

  if (
    !isFetchingDetails &&
    errorPagePortal &&
    (isUndefined(state) || Number(bonusId) !== bonusDetails?.bonusId)
  ) {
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
      {isDisplayConfirmModal && (
        <ConfirmModal
          title={t('web.personaloffice.bonuses.notification.changebonus')}
          subtitle={t('web.personaloffice.bonuses.notification.changebonus2')}
          confirm={t('web.personaloffice.bonuses.button.changebonus.confirm')}
          close={t('web.personaloffice.bonuses.button.changebonus.close')}
          onConfirm={(e: MouseEvent) => {
            acceptBonus({
              e,
              options: { isRedirectToGameOnStartPwsBonus: false }
            });
            setIsDisplayConfirmModal(false);
          }}
          onClose={(e: MouseEvent) => {
            e.stopPropagation();
            setIsDisplayConfirmModal(false);
          }}
        />
      )}
      {isHeaderBackShow && !isFetchingDetails && (
        <BonusBackHeader
          title={`content.bonus.template.name.bs.${campaignId}`}
          bonusName={bonusName}
        />
      )}
      <BsBonusDetailsCommon
        bonusDetails={bonusDetails as DoubleNormalizedBsBonusType}
        isFetchingDetails={isFetchingDetails}
        onAccept={onBonusAccept}
        isRequestProcessing={isRequestProcessing}
        cardColor={
          isActuallyPwsBonus ? BONUS_CARD_COLORS.ORANGE : BONUS_CARD_COLORS.BLUE
        }
      />
    </Box>
  );
};

const WrappedBsBonusDetails = () => (
  <BonusHunterWrapper>
    <BsBonusDetailsV2 />
  </BonusHunterWrapper>
);

export default WrappedBsBonusDetails;
