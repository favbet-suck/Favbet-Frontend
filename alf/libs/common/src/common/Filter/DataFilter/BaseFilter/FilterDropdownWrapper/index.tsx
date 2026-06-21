import { type ComponentType, useCallback } from 'react';
import clsx from 'clsx';
import { useDeviceStore } from '@namespace/device';
import type { DateSelectArrowConfig } from '../../../../DateSelect/types';
import type { DateRangeValue, FilterData } from '../../../store/types';
import type {
  ComponentExternalProps,
  FilterComponentProps,
  FilterOption
} from '../../../types';
import { FilterSelect } from './Select';

import styles from './index.module.css';

type FilterDropdownWrapperProps = {
  isInline?: boolean;
  arrowConfig?: DateSelectArrowConfig;
  filterKey: string;
  label: string;
  value: string;
  currentFilterData: FilterData;
  disabled: boolean;
  cancelLabel?: string;
  options: FilterOption[];
  onChange: (val: { [key: string]: string }) => void;
  'data-role'?: string;
  Component?: ComponentType<FilterComponentProps>;
  componentProps?: ComponentExternalProps;
  selectClassName?: string;
  wrapperClassName?: string;
};

type OnControlChange = {
  (val: Record<string, string | number | null>): void;
  (val: DateRangeValue, isPreformatted: boolean): void;
};

export const FilterDropdownWrapper = ({
  isInline,
  arrowConfig,
  filterKey,
  label,
  value,
  currentFilterData,
  disabled,
  cancelLabel,
  options,
  onChange,
  'data-role': dataRole,
  Component,
  componentProps,
  selectClassName,
  wrapperClassName
}: FilterDropdownWrapperProps) => {
  const Control = Component || FilterSelect;
  const { isDesktop } = useDeviceStore();

  const onControlChange = useCallback<OnControlChange>(
    (
      val: DateRangeValue | Record<string, string | number>,
      isPreformatted = false
    ) => {
      let newValue: FilterData;
      if (isPreformatted) {
        newValue = val as FilterData;
      } else {
        newValue = {
          [filterKey]: (
            val as Record<string, string | number>
          )?.value?.toString()
        };
      }

      onChange(newValue);
    },
    [filterKey, onChange]
  );

  return (
    <div
      data-role={dataRole && `${dataRole}-${filterKey}-wrapper`}
      key={`filterGroup-${filterKey}`}
      className={clsx([
        isInline ? styles.filterGroupInline : styles.filterGroup,
        filterKey === 'dateOptionId' && isInline && styles.dateFilter,
        `filterGroup_${filterKey}`,
        wrapperClassName
      ])}
    >
      <Control
        label={label}
        currentFilterData={currentFilterData}
        arrowConfig={arrowConfig}
        cancelLabel={cancelLabel}
        options={options}
        onChange={onControlChange}
        disabled={disabled}
        value={value}
        isDesktop={isDesktop}
        selectClassName={selectClassName}
        data-role={dataRole && `${dataRole}-${filterKey}`}
        {...componentProps}
      />
    </div>
  );
};
