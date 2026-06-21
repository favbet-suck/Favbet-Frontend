import {
  riskFreeAggregatedStatusesMap,
  riskFreeStates,
  useRiskFreeBonusActions
} from '@namespace/bonuses';
import { useRiskFreeBonus } from '@namespace/bonuses/src/store';
import { useI18n } from '@namespace/i18n';
import { getBonusIcon } from '../../../../utils/getBonusIcon';
import { BonusCard } from '../../common/BonusCard';
import { BONUS_RISK_FREE_TYPES } from '../../constants';

export const RiskFreeBonusCard = ({ bonusId, onAccept }) => {
  const { t } = useI18n();

  const bonus = useRiskFreeBonus(bonusId);

  const { openDetails, handleClick, isRequestProcessing } =
    useRiskFreeBonusActions(bonus, onAccept);

  const {
    bonusName,
    expireTime,
    bonusModelId,
    state,
    isShowButton,
    buttonType,
    countdownTimerTitle,
    isCountdownTimerEnabled,
    isActivation,
    bonusDetailsList
  } = bonus;

  const showExpiredBlock =
    state === riskFreeStates.ERF_STATE_EXPIRED_TIME_ACTIVATION ||
    state === riskFreeStates.ERF_STATE_EXPIRED_TIME_USAGE;

  const imageUrl = getBonusIcon({ bonus });

  return (
    <BonusCard
      onAccept={handleClick}
      isShowButton={isShowButton}
      buttonTitle={t(`web.personaloffice.bonuses.button.${buttonType}`)}
      status={riskFreeAggregatedStatusesMap[state]}
      bonus={bonus}
      isCountdownTimerEnabled={isCountdownTimerEnabled}
      countdownTimerTitle={countdownTimerTitle}
      openDetails={openDetails}
      imageUrl={imageUrl}
      bonusName={bonusName}
      bonusModelId={bonusModelId}
      detailsList={bonusDetailsList}
      expireTime={expireTime}
      isActivation={isActivation}
      isRequestProcessing={isRequestProcessing}
      type={BONUS_RISK_FREE_TYPES}
      showExpiredBlock={showExpiredBlock}
    />
  );
};
