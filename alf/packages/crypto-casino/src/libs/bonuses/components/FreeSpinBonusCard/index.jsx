import { useCallback } from 'react';
import {
  freeSpinAggregatedStatusesMap,
  freeSpinStates,
  useFreeSpinBonus,
  useFreeSpinBonusActions
} from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';
import { getBonusIcon } from '../../../../utils/getBonusIcon';
import { useDepositRouteByCurrency } from '../../../payments/hooks';
import { BonusCard } from '../../common/BonusCard';
import { useFreeSpinBonusDetails } from '../../hooks/useFreeSpinBonusDetails';

const CUSTOM_FS_AGGREGATED_STATUSES = {
  ...freeSpinAggregatedStatusesMap,
  [freeSpinStates.FREESPIN_RELEASED]: 'inProgress'
};

const FreeSpinBonusCard = ({ bonusId, onAccept, onWagerAccept }) => {
  const bonus = useFreeSpinBonus(bonusId);
  const { t } = useI18n();

  const { getDepositRoute } = useDepositRouteByCurrency();

  const { acceptFreeSpin, openDetails, isRequestProcessing } =
    useFreeSpinBonusActions({
      bonus,
      onAccept,
      onWagerAccept,
      isPlayModeInSearch: true
    });
  const {
    state,
    bonusModelId,
    isShowButton,
    buttonType,
    progressBarStatus,
    isWagerEnabled,
    countdownTimerTitle,
    isExpireTimeEnabled,
    isActivation,
    bonusName,
    expireTime,
    isReleased
  } = bonus;

  const { minDepositValue, detailsList, isCountdownTimerEnabled, rewardInfo } =
    useFreeSpinBonusDetails({ bonus });

  const handleAccept = useCallback(
    (event) => {
      const depositRoute = getDepositRoute(bonus?.currency);

      acceptFreeSpin(event, depositRoute);
    },
    [acceptFreeSpin, getDepositRoute, bonus]
  );

  const isPotentialBonusStatus =
    CUSTOM_FS_AGGREGATED_STATUSES[state] ===
    freeSpinAggregatedStatusesMap[freeSpinStates.FREESPIN_POTENCIAL];

  const showExpiredBlock = state === freeSpinStates.FREESPIN_EXPIRED;

  const imageUrl = getBonusIcon({ bonus });

  return (
    <BonusCard
      bonus={bonus}
      onAccept={handleAccept}
      isShowButton={isShowButton}
      buttonTitle={t(`web.personaloffice.bonuses.button.${buttonType}`)}
      progressBarStatus={progressBarStatus}
      isWagerEnabled={isWagerEnabled}
      status={CUSTOM_FS_AGGREGATED_STATUSES[state]}
      countdownTimerTitle={countdownTimerTitle}
      isCountdownTimerEnabled={isCountdownTimerEnabled}
      isExpireTimeEnabled={isExpireTimeEnabled}
      openDetails={openDetails}
      isActivation={isActivation}
      minDepositValue={minDepositValue}
      detailsList={detailsList}
      imageUrl={imageUrl}
      bonusName={bonusName}
      bonusModelId={bonusModelId}
      expireTime={expireTime}
      isRequestProcessing={isRequestProcessing}
      isReleased={isReleased}
      type={['casino']}
      wagerOnSeparateLine={false}
      rewardInfo={rewardInfo}
      isPotentialBonusStatus={isPotentialBonusStatus}
      showExpiredBlock={showExpiredBlock}
    />
  );
};

export default FreeSpinBonusCard;
