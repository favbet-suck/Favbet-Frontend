import { useI18n } from '@namespace/i18n';
import { jackpotWinsAggregatedStatusesMap } from '../../constants';
import { useJackpotWinBonusActions } from '../../hooks/useJackpotWinBonusActions';
import { useJackpotWinBonus } from '../../store';
import { BonusCard } from '../BonusCard';

import styles from './index.module.css';

export const JackpotWinBonusCard = ({
  bonusId,
  onAccept
}: {
  bonusId: number;
  onAccept?: () => void;
}) => {
  const { t } = useI18n();
  const bonusData = useJackpotWinBonus(bonusId);

  const { handleClick, isRequestProcessing } = useJackpotWinBonusActions(
    bonusData,
    onAccept
  );

  const {
    status,
    isShowButton,
    isCountdownTimerEnabled,
    bonusDetailsList,
    expireTime,
    jackpotType
  } = bonusData;

  return (
    <BonusCard
      onAccept={handleClick}
      isShowButton={isShowButton}
      buttonTitle={t('account.bonusCard.jackpotWins.buttonTitle.accept')}
      status={jackpotWinsAggregatedStatusesMap[status]}
      bonus={bonusData}
      isCountdownTimerEnabled={isCountdownTimerEnabled}
      countdownTimerTitle={t(
        'web.personaloffice.bonuses.timer.time.to.accepts'
      )}
      detailsList={bonusDetailsList}
      imageUrl="/images/bonuses/jackpotBonus.png"
      bonusName={t(`bonuses.details.jackpot.${jackpotType}`)}
      expireTime={expireTime}
      isRequestProcessing={isRequestProcessing}
      classNames={{
        labelContainer: styles[`labelContainer_${status}`],
        labelText: styles[`labelText_${status}`],
        bonusCard: styles.bonusCard
      }}
      actionButtonActionType="color5"
    />
  );
};
