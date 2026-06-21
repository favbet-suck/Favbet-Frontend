import { useCallback, useMemo } from 'react';
import { AText, Box, Select } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { usePrevious } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { DATE_RANGE_FILTER_VALUE } from '../../constants';
import type { DateRangeValue } from '../Filter/store/types';
import { DateRange } from './components/DateRange';
import type { DateSelectArrowConfig } from './types';

type DateSelectOption = {
  label: string;
  value: string;
};

type DateSelectProps = {
  label?: string;
  options: DateSelectOption[];
  onChange: (
    val: DateRangeValue | Record<string, string | number | null>,
    isPreformatted?: boolean
  ) => void;
  value: string;
  className?: string;
  currentFilterData: DateRangeValue;
  'data-role'?: string;
  okLabel?: string;
  cancelLabel?: string;
  size?: 'xs' | 's' | 'm';
  isWithDateRange?: boolean;
  defaultDateRange?: string;
  isOnlyDateRange?: boolean;
  arrowConfig?: DateSelectArrowConfig;
  maxMinDate?: { years: number };
  placeholders?: { from: string; to: string };
};

export const DateSelect = ({
  label,
  options,
  onChange,
  value,
  className,
  currentFilterData,
  'data-role': dataRole,
  okLabel = 'datePicker.ok',
  cancelLabel = 'datePicker.cancel',
  size = 's',
  isWithDateRange = false,
  defaultDateRange,
  isOnlyDateRange = false,
  arrowConfig = {},
  maxMinDate = { years: 2 },
  placeholders
}: DateSelectProps) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();

  const prevValue = usePrevious(value);

  const onDateRangeChange = useCallback(
    (dateRange: DateRangeValue) => {
      onChange(dateRange, true);
    },
    [onChange]
  );

  const { filterArrowName = 'icons/general/nav/dropdown_down', arrowSize } =
    arrowConfig;

  const newOptions = useMemo(() => {
    const currentOptions = options.map(({ label: title, value: v }) => ({
      title: t(title),
      value: v
    }));

    if (isWithDateRange) {
      currentOptions.push({
        title: t('personalOffice.filter.options.date.dateRange'),
        value: DATE_RANGE_FILTER_VALUE
      });
    }

    return currentOptions;
  }, [options, isWithDateRange, t]);

  return (
    <Box bottom="s" direction="column" className={className}>
      {label && (
        <Box bottom="s">
          <AText
            data-role={dataRole && `${dataRole}-label`}
            color="po_txt_color_1"
          >
            {t(label)}
          </AText>
        </Box>
      )}
      {value === DATE_RANGE_FILTER_VALUE ? (
        <DateRange
          placeholders={placeholders}
          onChange={onDateRangeChange}
          value={currentFilterData}
          maxMinDate={maxMinDate}
          prevDateOptionId={prevValue}
          defaultDateRange={defaultDateRange}
          okLabel={t(okLabel)}
          cancelLabel={t(cancelLabel)}
          isOnlyDateRange={isOnlyDateRange}
        />
      ) : (
        <Select
          options={newOptions}
          onChange={onChange}
          iconDropDownName={filterArrowName}
          arrowSize={arrowSize}
          value={value}
          size={size}
          isDesktop={isDesktop}
          data-role={dataRole}
        />
      )}
    </Box>
  );
};
