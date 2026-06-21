export type SaveLimitsArgs = {
  limit?: number | string;
  amount?: number | string;
  period?: number | string;
  duration?: string;
  durationAmount?: number;
};

export type ExpiredInfoProps = {
  className?: string;
  color?: string;
  align?: 'left' | 'center' | 'right';
  breed?: 'R' | 'RU' | 'B' | 'BU';
};
