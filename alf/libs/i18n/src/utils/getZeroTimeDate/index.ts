import { DateTime } from 'luxon';
import { useI18nStore } from '../../store';

export const getZeroTimeDateNow = () => {
  const { timezone } = useI18nStore.getState();

  return DateTime.now().setZone(timezone).startOf('day');
};
