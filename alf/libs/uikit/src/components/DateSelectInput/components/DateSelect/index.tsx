import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { DateTime } from 'luxon';
import { useDeviceStore } from '@namespace/device';
import { INTENT } from '../../../../constants';
import { Box } from '../../../Box';
import { Select } from '../../../Select';
import { Option, SelectOnChangeDataType } from '../../../Select/types';
import { DateSelectProps } from '../../types';

const DATE_PARTS = {
  DAY: 'day',
  MONTH: 'month',
  YEAR: 'year'
} as const;

type DatePart = (typeof DATE_PARTS)[keyof typeof DATE_PARTS];

export const DateSelect: FC<DateSelectProps> = ({
  date,
  onChange,
  minDate,
  maxDate,
  disabled,
  intentType,
  size,
  arrowSize,
  error,
  'data-role': dataRole,
  dayPlaceholder,
  monthPlaceholder,
  yearPlaceholder,
  hasDesktopSelect
}) => {
  const [selectedParts, setSelectedParts] = useState<{
    day?: number;
    month?: number;
    year?: number;
  }>({});

  const { isDesktop } = useDeviceStore();

  useEffect(() => {
    if (date) {
      setSelectedParts({
        day: date.day,
        month: date.month,
        year: date.year
      });
    }
  }, [date]);

  const years = useMemo<Option[]>(() => {
    const yearRange = [];
    for (let y = maxDate.year; y >= minDate.year; y--) {
      yearRange.push({ value: y, title: String(y) });
    }
    return yearRange;
  }, [minDate, maxDate]);

  const months = useMemo<Option[]>(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      value: i + 1,
      title: String(i + 1).padStart(2, '0')
    }));
  }, []);

  const days = useMemo<Option[]>(() => {
    return Array.from({ length: 31 }, (_, i) => ({
      value: i + 1,
      title: String(i + 1).padStart(2, '0')
    }));
  }, []);

  const handleChange = useCallback(
    (part: DatePart, newValue: number) => {
      const newParts = { ...selectedParts, [part]: newValue };
      setSelectedParts(newParts);

      if (newParts.day && newParts.month && newParts.year) {
        let finalDay = newParts.day;

        // Only check and adjust if the day is greater than 28
        if (newParts.day > 28) {
          // Create a date for the first day of the month to get the number of days
          const firstDayOfMonth = DateTime.fromObject({
            year: newParts.year,
            month: newParts.month,
            day: 1
          });

          // Get the number of days in the month
          const { daysInMonth } = firstDayOfMonth;
          if (daysInMonth) {
            // Adjust the day if it exceeds the number of days in the month
            finalDay = Math.min(newParts.day, daysInMonth);
          }

          // Update selected parts if day was adjusted
          if (finalDay !== newParts.day) {
            setSelectedParts((prev) => ({ ...prev, day: finalDay }));
          }
        }

        const newDate = DateTime.fromObject({
          year: newParts.year,
          month: newParts.month,
          day: finalDay
        });

        onChange(newDate);
      }
    },
    [selectedParts, onChange, minDate, maxDate]
  );
  const selectProps = {
    disabled,
    intentType,
    size,
    arrowSize,
    hasDesktopSelect: isDesktop || hasDesktopSelect,
    intent: error ? INTENT.ERROR : INTENT.DEFAULT
  };

  return (
    <Box gap="s" flex="1" data-role={dataRole && `${dataRole}-input`}>
      <Select
        name="day"
        options={days}
        value={selectedParts.day}
        onChange={({ value }: SelectOnChangeDataType) => {
          handleChange(DATE_PARTS.DAY, Number(value));
        }}
        placeholder={dayPlaceholder}
        {...selectProps}
      />
      <Select
        name="month"
        options={months}
        value={selectedParts.month}
        onChange={({ value }: SelectOnChangeDataType) => {
          handleChange(DATE_PARTS.MONTH, Number(value));
        }}
        placeholder={monthPlaceholder}
        {...selectProps}
      />
      <Select
        name="year"
        options={years}
        value={selectedParts.year}
        onChange={({ value }: SelectOnChangeDataType) => {
          handleChange(DATE_PARTS.YEAR, Number(value));
        }}
        placeholder={yearPlaceholder}
        {...selectProps}
      />
    </Box>
  );
};
