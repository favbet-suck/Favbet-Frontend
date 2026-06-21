import { useCallback } from 'react';
import {
  fundsAggregatedStatusesMap,
  fundsStates,
  getOutputBetType,
  useConvertationConfig,
  useFundsBonus,
  useFundsBonusActions
} from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';
import { useGetCurrentCurrency } from '@namespace/user/src/store';
import { getBonusIcon } from '../../../../utils/getBonusIcon';
import { useDepositRouteByCurrency } from '../../../payments/hooks';
import { BonusCard } from '../../common/BonusCard';
import {
  BONUS_CARD_COLORS,
  BONUS_LABELS_BY_BET_TYPE,
  PWS_WAGER_STATES
} from '../../constants';
import { createBonusDetailsFormatter } from '../../utils/createBonusDetailsFormatter';

const expiredBlockStates = [
  fundsStates.BONUS_WASNOT_ACTIVATED,
  fundsStates.BONUS_INCOME_NOT_ACHIEVED
];

const FundsBonusCard = ({ bonusId, onAccept, onWagerAccept }) => {
  const convertationConfig = useConvertationConfig();
  const bonus = useFundsBonus(bonusId, {
    createBonusDetailsFormatter,
    pwsAdditionalWagerStates: PWS_WAGER_STATES,
    convertationConfig
  });

  const { t } = useI18n();

  const { getDepositRoute } = useDepositRouteByCurrency();
  const currency = useGetCurrentCurrency();

  const { openDetails, acceptBonus, isRequestProcessing } =
    useFundsBonusActions(bonus, onAccept, onWagerAccept, currency);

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
    outputBetType,
    currency: bonusCurrency,
    isCashback,
    bonusMaxSum,
    incomeDepositMin
  } = bonus;

  const bonusWagerType = getOutputBetType(outputBetType);
  const labels = BONUS_LABELS_BY_BET_TYPE[bonusWagerType] || undefined;

  const isCompleted = state === fundsStates.BONUS_RELEASED;
  const isCashbackActive = isCashback && state === fundsStates.BONUS_ACTVATED;

  const onBonusAccept = (e) => {
    e.stopPropagation();
    handleAccept(e);
  };

  const minDepositValue =
    // incomeDepositMin - cashback, minDeposit - BS bonuses
    incomeDepositMin
      ? `${t('web.personaloffice.bonuses.min.deposit')} ${incomeDepositMin} ${currency}`
      : null;

  const rewardInfo = isCompleted
    ? t('web.personaloffice.bonuses.reward.bonusystem', [
        bonusMaxSum,
        bonusCurrency,
        currency
      ])
    : null;

  const cashbackInfo = isCashbackActive
    ? t('web.personaloffice.bonuses.available.cashback', [
        bonusMaxSum,
        bonusCurrency,
        currency
      ])
    : null;

  const isPotentialBonusStatus = state === fundsStates.BONUS_POTENCIAL;

  const showExpiredBlock =
    !isWagerEnabled && expiredBlockStates.includes(state);

  const imageUrl = getBonusIcon({ bonus });

  return (
    <BonusCard
      onAccept={onBonusAccept}
      isShowButton={isShowButton}
      buttonTitle={t(`web.personaloffice.bonuses.button.${buttonType}`)}
      progressBarStatus={progressBarStatus}
      isWagerEnabled={isWagerEnabled}
      status={fundsAggregatedStatusesMap[state]}
      bonus={bonus}
      countdownTimerTitle={countdownTimerTitle}
      isCountdownTimerEnabled={isCountdownTimerEnabled}
      openDetails={openDetails}
      detailsList={bonusDetailsList}
      imageUrl={imageUrl}
      expireTime={expireTime}
      isRequestProcessing={isRequestProcessing}
      cardColor={BONUS_CARD_COLORS.BLUE}
      type={type || labels}
      minDepositValue={minDepositValue}
      rewardInfo={rewardInfo}
      isPotentialBonusStatus={isPotentialBonusStatus}
      cashbackInfo={cashbackInfo}
      showExpiredBlock={showExpiredBlock}
    />
  );
};

export default FundsBonusCard;
