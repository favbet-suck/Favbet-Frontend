import { useMemo } from 'react';
import { AText, ATextSizeProps } from '@alf/uikit';
import { useCountdown } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';

type TimerProps = {
  periodEndDt: string | number;
  size?: ATextSizeProps;
};

export const Timer = ({ periodEndDt, size = 's' }: TimerProps) => {
  const { f, t } = useI18n();

  const time = useMemo(() => {
    return (
      f.getDateTime({ date: periodEndDt }).toMillis() -
      f.getDateTime().toMillis()
    );
  }, [f, periodEndDt]);
  const { days, hours, minutes } = useCountdown(time);

  return (
    <AText size={size} breed="B">
      {t('web.responsiblegambling.exclusionlimit.finishtimer.units', [
        days,
        hours,
        minutes
      ])}
    </AText>
  );
};
