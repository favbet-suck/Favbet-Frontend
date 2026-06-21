import { TFunction } from '@namespace/i18n';

type AtwInfo = {
  atw: number;
  currency: string;
} | null;

type GetAmountInputHintParams = {
  atwInfo?: AtwInfo;
  isAtw?: boolean;
  limits?: {
    min: number | string;
    max: number | string;
  };
  currency?: string;
  t: TFunction;
};

type ShouldUseAtwLimitParams = {
  atw?: number;
  isAtw?: boolean;
  maxWithdraw?: number | string;
};

export const getAmountInputHint = ({
  isAtw,
  atwInfo,
  limits,
  currency,
  t
}: GetAmountInputHintParams) => {
  const { min, max } = limits ?? {};

  return isAtw
    ? t('web.balance.withdrawal.atw.available', [
        atwInfo?.atw,
        atwInfo?.currency
      ])
    : t('personalOffice.balance.sw.forms.withdraw.cardAmount.hint', [
        min,
        max,
        currency
      ]);
};

export const shouldUseAtwLimit = ({
  isAtw,
  atw,
  maxWithdraw
}: ShouldUseAtwLimitParams) => {
  return isAtw && Number(atw) <= Number(maxWithdraw);
};
