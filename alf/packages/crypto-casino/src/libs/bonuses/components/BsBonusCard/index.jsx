import { useCallback, useState } from 'react';
import {
  bonusSystemStates,
  bsBonusesAggregatedStatusesMap,
  useBsBonus,
  useBsBonusActions,
  useConvertationConfig
} from '@namespace/bonuses';
import { ConfirmModal } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useGetCurrentCurrency } from '@namespace/user/src/store';
import { getBonusIcon } from '../../../../utils/getBonusIcon';
import { useDepositRouteByCurrency } from '../../../payments/hooks';
import { BonusCard } from '../../common/BonusCard';
import { BONUS_CARD_COLORS, PWS_WAGER_STATES } from '../../constants';
import { createBonusDetailsFormatter } from '../../utils/createBonusDetailsFormatter';

const expiredBlockStates = [
  bonusSystemStates.EXPIRED_POTENTIAL,
  bonusSystemStates.EXPIRED_PROPOSED
];

export const BsBonusCard = ({
  bonusId,
  onAccept,
  onWagerAccept,
  isThereActiveBonus
}) => {
  const convertationConfig = useConvertationConfig();

  const [isDisplayConfirmModal, setIsDisplayConfirmModal] = useState(false);
  const bonus = useBsBonus(bonusId, {
    createBonusDetailsFormatter,
    pwsAdditionalWagerStates: PWS_WAGER_STATES,
    convertationConfig
  });

  const { t } = useI18n();

  const { getDepositRoute } = useDepositRouteByCurrency();
  const currency = useGetCurrentCurrency();

  const { openDetails, acceptBonus, isRequestProcessing } = useBsBonusActions(
    bonus,
    onAccept,
    onWagerAccept,
    currency
  );

  const handleAccept = useCallback(
    (e) => {
      const depositRoute = getDepositRoute(bonus?.currency);

      acceptBonus({ e, depositRoute });
    },
    [acceptBonus, getDepositRoute, bonus]
  );

  const {
    expireTime,
    state,
    isShowButton,
    buttonType,
    isWagerEnabled,
    progressBarStatus,
    countdownTimerTitle,
    isCountdownTimerEnabled,
    bonusDetailsList,
    type,
    triggerSettings,
    amountForWager,
    triggeredCurrency,
    currency: bonusCurrency,
    bonusMaxSum
  } = bonus;

  const minDeposit = triggerSettings?.currency?.minDeposit;

  const isCompleted = state === bonusSystemStates.COMPLETED;

  const onBonusAccept = (e) => {
    e.stopPropagation();
    return isThereActiveBonus && state === bonusSystemStates.PROPOSED
      ? setIsDisplayConfirmModal(true)
      : handleAccept(e);
  };

  const minDepositValue =
    // incomeDepositMin - cashback, minDeposit - BS bonuses
    minDeposit
      ? `${t('web.personaloffice.bonuses.min.deposit')} ${minDeposit} ${currency}`
      : null;

  const rewardInfo = isCompleted
    ? t('web.personaloffice.bonuses.reward.bonusystem', [
        // amountForWager - BS bonuses, bonusMaxSum - cashback
        String(amountForWager.toFixed(2)) || bonusMaxSum,
        bonusCurrency,
        // triggeredCurrency - BS bonuses, currency - cashback
        triggeredCurrency || currency
      ])
    : null;

  const isPotentialBonusStatus = state === bonusSystemStates.POTENTIAL;

  const showExpiredBlock =
    !isWagerEnabled && expiredBlockStates.includes(state);

  const imageUrl = getBonusIcon({ bonus });

  return (
    <>
      <BonusCard
        onAccept={onBonusAccept}
        isShowButton={isShowButton}
        buttonTitle={t(`web.personaloffice.bonuses.button.${buttonType}`)}
        progressBarStatus={progressBarStatus}
        isWagerEnabled={isWagerEnabled}
        status={bsBonusesAggregatedStatusesMap[state]}
        bonus={bonus}
        countdownTimerTitle={countdownTimerTitle}
        isCountdownTimerEnabled={isCountdownTimerEnabled}
        openDetails={openDetails}
        detailsList={bonusDetailsList}
        imageUrl={imageUrl}
        expireTime={expireTime}
        isRequestProcessing={isRequestProcessing}
        cardColor={BONUS_CARD_COLORS.BLUE}
        type={type}
        minDepositValue={minDepositValue}
        rewardInfo={rewardInfo}
        isPotentialBonusStatus={isPotentialBonusStatus}
        cashbackInfo={null}
        showExpiredBlock={showExpiredBlock}
      />

      {isDisplayConfirmModal && (
        <ConfirmModal
          title={t('web.personaloffice.bonuses.notification.changebonus')}
          subtitle={t('web.personaloffice.bonuses.notification.changebonus2')}
          confirm={t('web.personaloffice.bonuses.button.changebonus.confirm')}
          close={t('web.personaloffice.bonuses.button.changebonus.close')}
          onConfirm={(e) => {
            handleAccept(e);
            setIsDisplayConfirmModal(false);
          }}
          onClose={(e) => {
            e.stopPropagation();
            setIsDisplayConfirmModal(false);
          }}
        />
      )}
    </>
  );
};
