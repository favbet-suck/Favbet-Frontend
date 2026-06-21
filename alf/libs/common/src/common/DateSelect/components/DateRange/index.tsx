import { useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import { DateTime, type DurationLike } from 'luxon';
import { AText, Box, DatePicker } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { IS_WIDGET } from '@namespace/widget/src/constants';
import { DATE_RANGE_FILTER_VALUE } from '../../../../constants';
import type { DateRangeValue } from '../../../Filter/store/types';
import { getInitialDatesForDateRange } from './utils/getInitialDatesForDateRange';

import styles from './index.module.css';

type DateRangeProps = {
  onChange: (val: DateRangeValue) => void;
  value: DateRangeValue;
  okLabel?: string;
  cancelLabel?: string;
  maxMinDate?: DurationLike;
  prevDateOptionId?: string;
  defaultDateRange?: string;
  placeholders?: { from: string; to: string };
  isOnlyDateRange?: boolean;
};

const MAX_RANGE = 90;

export const DateRange = ({
  onChange,
  value,
  okLabel,
  cancelLabel,
  maxMinDate = { years: 2 },
  prevDateOptionId,
  defaultDateRange,
  placeholders,
  isOnlyDateRange = false
}: DateRangeProps) => {
  const { startDate = null, endDate = null } = useMemo<{
    startDate?: DateTime | null;
    endDate?: DateTime | null;
  }>(
    () => getInitialDatesForDateRange(value, prevDateOptionId),
    [prevDateOptionId, value]
  );

  const { from, to } = placeholders ?? {};
  const { f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const [dateFrom, setDateFrom] = useState(startDate);

  const [dateTo, setDateTo] = useState(endDate);

  useEffect(() => {
    onChangeRef.current?.({
      dateOptionId: DATE_RANGE_FILTER_VALUE,
      startDate: dateFrom,
      endDate: dateTo ? dateTo.plus({ days: 1 }) : null
    });
  }, [dateFrom, dateTo]);

  const startOfToday = f.getDateTime().startOf('day');
  const minDateFrom = startOfToday.minus(maxMinDate);
  const maxDateFrom = startOfToday;
  const minDateTo = dateFrom;
  const maxDateTo = DateTime.min(
    f.getDateTime({ date: dateFrom }).startOf('day').plus({ days: MAX_RANGE }),
    startOfToday
  );

  const onDateFromChange = (date: DateTime | null) => {
    setDateFrom(date);

    if (
      date &&
      dateTo &&
      (date > dateTo || date.plus({ days: MAX_RANGE }) < dateTo)
    ) {
      setDateTo(null);
    }
  };

  return (
    <Box
      align="center"
      className={clsx(isOnlyDateRange && styles.dateRangeContainer)}
    >
      <DatePicker
        placeholder={from}
        okLabel={okLabel}
        cancelLabel={cancelLabel}
        date={dateFrom}
        onChange={onDateFromChange}
        disabledSuccess={true}
        variant={IS_WIDGET ? 'inline' : 'dialog'}
        className={styles.datePickerClassName}
        format={DATE_FORMATS_TYPES.dd_MM_yy}
        minDate={minDateFrom}
        maxDate={maxDateFrom}
        inputDataRole="date-from-input"
        iconDataRole="date-from-btn"
      />
      {!isOnlyDateRange && (
        <AText
          size="m"
          color="input_txt_placeholder"
          className={styles.separator}
        >
          &#8211;
        </AText>
      )}

      <DatePicker
        placeholder={to}
        okLabel={okLabel}
        cancelLabel={cancelLabel}
        date={dateTo}
        onChange={(date) => setDateTo(date)}
        disabledSuccess={true}
        variant={IS_WIDGET ? 'inline' : 'dialog'}
        className={styles.datePickerClassName}
        format={DATE_FORMATS_TYPES.dd_MM_yy}
        minDate={minDateTo}
        maxDate={maxDateTo}
        initialFocusedDate={dateFrom}
        disabled={!dateFrom}
        inputDataRole="date-to-input"
        iconDataRole="date-to-btn"
      />

      {!isOnlyDateRange && (
        <Box className={styles.closeIconContainer}>
          <Icon
            data-role="data-range-close"
            onClick={() =>
              onChangeRef.current?.({
                dateOptionId: prevDateOptionId ?? defaultDateRange ?? '2',
                startDate: null,
                endDate: null
              })
            }
            name="icons/general/action/close"
            size="s"
            color="po_menutxt_color_5"
          />
        </Box>
      )}
    </Box>
  );
};
