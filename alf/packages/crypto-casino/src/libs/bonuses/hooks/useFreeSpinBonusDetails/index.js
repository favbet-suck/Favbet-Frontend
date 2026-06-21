import { BONUS_DETAILS_KEYS, freeSpinStates } from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';
import { useConvertToWalletCryptoByRate } from '../../../../hooks/useConvertToWalletCryptoByRate';

export const useFreeSpinBonusDetails = ({ bonus }) => {
  const { t } = useI18n();

  const {
    bonusDetailsList,
    incomeDepositMin,
    isCountdownTimerEnabled,
    state,
    freespinCount
  } = bonus;

  const countdownStates = [
    freeSpinStates.FREESPIN_POTENCIAL,
    freeSpinStates.FREESPIN_PROPOSED,
    freeSpinStates.FREESPIN_WAGERING,
    freeSpinStates.FREESPIN_ACTVATED,
    freeSpinStates.FREESPIN_RELEASED
  ];

  const isCompleted = state === freeSpinStates.FREESPIN_USED;

  const { currency, getConvertedValue } = useConvertToWalletCryptoByRate();

  const countdownEnabled =
    isCountdownTimerEnabled || countdownStates.includes(state);

  const rewardInfo = isCompleted
    ? t('web.personaloffice.bonuses.reward.freespin', [freespinCount])
    : null;

  return {
    detailsList: [
      ...bonusDetailsList,
      ...(incomeDepositMin
        ? [
            {
              key: BONUS_DETAILS_KEYS.MIN_DEPOSIT,
              name: t('web.personaloffice.bonuses.min.deposit'),
              value: `${getConvertedValue(incomeDepositMin)} ${currency}`,
              isDisplay: Boolean(incomeDepositMin)
            }
          ]
        : [])
    ],
    isCountdownTimerEnabled: countdownEnabled,
    rewardInfo,
    minDepositValue: incomeDepositMin
      ? `${t('web.personaloffice.bonuses.min.deposit')} ${getConvertedValue(incomeDepositMin)} ${currency}`
      : null
  };
};
