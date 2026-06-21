import { FFunction, TFunction } from '@namespace/i18n';
import {
  ACCENT_COLOR_TYPE_BY_BONUS,
  BONUSES_TYPES_FOR_IMAGES,
  jackpotWinsStates
} from '../../../constants';
import { JackpotWin, NormalizedJackpotBonusType } from '../../../types';
import prepareBonusDetailsList from '../../../utils/prepareBonusDetailsList';

const getBonusDetailsList = ({
  bonusData,
  f,
  t,
  providerName,
  gameName
}: {
  bonusData: JackpotWin;
  f: FFunction;
  t: TFunction;
  gameName: string;
  providerName: string;
}) => {
  const { userAmount, userCurrency, createdAt, status, expiresAt } = bonusData;
  const DATE_FORMATS_TYPES = f.getFormats();

  return prepareBonusDetailsList([
    {
      name: t('bonuses.details.jackpot.amount'),
      value: `${userAmount} ${userCurrency}`,
      isDisplay: true,
      isBonusAmount: true
    },
    {
      name: t('bonuses.details.jackpot.received'),
      value: f
        .getDateTime({
          date: createdAt
        })
        ?.toFormat(DATE_FORMATS_TYPES.IN_HOUSE_JACKPOT_DATE_FORMAT),
      isDisplay: status === jackpotWinsStates.ACCEPTED
    },
    {
      name: t('bonuses.details.jackpot.expiryDate'),
      value: f
        .getDateTime({
          date: expiresAt
        })
        ?.toFormat(DATE_FORMATS_TYPES.IN_HOUSE_JACKPOT_DATE_FORMAT),
      isDisplay: status === jackpotWinsStates.EXPIRED
    },
    {
      name: t('bonuses.details.jackpot.provider'),
      value: providerName,
      isDisplay: Boolean(providerName)
    },
    {
      name: t('bonuses.details.jackpot.game'),
      value: gameName,
      isDisplay: Boolean(gameName)
    }
  ]);
};

export const normalizeJackpotWinBonusDetails = ({
  bonusData,
  f,
  t,
  gameName,
  providerName
}: {
  bonusData: JackpotWin;
  f: FFunction;
  t: TFunction;
  gameName: string;
  providerName: string;
}): NormalizedJackpotBonusType => {
  const { id: bonusId, status, expiresAt } = bonusData;

  const isActive = status === jackpotWinsStates.AVAILABLE;

  return {
    ...bonusData,
    bonusId,
    isShowButton: isActive,
    isCountdownTimerEnabled: isActive,
    expireTime: {
      sec: f
        .getDateTime({
          date: expiresAt
        })
        .toSeconds(),
      ms: f
        .getDateTime({
          date: expiresAt
        })
        .toMillis()
    },
    bonusDetailsList: getBonusDetailsList({
      bonusData,
      f,
      t,
      gameName,
      providerName
    }),
    imageColorAccent:
      ACCENT_COLOR_TYPE_BY_BONUS[BONUSES_TYPES_FOR_IMAGES.JACKPOT_BONUS],
    isJackpotBonus: true
  };
};
