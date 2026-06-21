import { useCallback } from 'react';
import { AText } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { DATE_FORMATS_TYPES, useI18n } from '@namespace/i18n';

export const DateColumn = ({ dt }) => {
  const { f } = useI18n();
  const formatDate = useCallback(
    (date, format) => f.getDateTime({ date }).toFormat(format),
    [f]
  );
  const { isDesktop } = useDeviceStore();
  return (
    <AText size={isDesktop ? 'm' : 's'}>
      {dt ? formatDate(dt, DATE_FORMATS_TYPES.DEPOSIT_HISTORY_DATE_TIME) : ''}
    </AText>
  );
};
