export type SaveLimitsArgs = {
  limit?: number | string;
  amount?: number | string;
  period?: number | string;
  duration?: string;
  durationAmount?: number;
  isShowTooltipText?: boolean;
  currencyClassName?: string;
  inputSize?: string;
};

export type ExpiredInfoProps = {
  className?: string;
  color?: string;
  align?: 'left' | 'center' | 'right';
  breed?: 'R' | 'RU' | 'B' | 'BU';
  size?: '2xs' | 'xs' | 's' | 'm' | 'l' | 'xl' | '2xl' | '3xl' | '4xl';
};
