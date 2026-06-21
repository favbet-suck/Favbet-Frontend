import type { DateSelectArrowConfig } from '../../../DateSelect/types';
import { useFiltersCtxStore } from '../../store';
import type { FilterData } from '../../store/types';
import type { FilterConfig } from '../../types';
import { FilterDropdownWrapper } from './FilterDropdownWrapper';

type BaseFilterProps = {
  filterConfig: FilterConfig;
  isInline?: boolean;
  onChange: (val: FilterData) => void;
  arrowConfig?: DateSelectArrowConfig;
  cancelLabel?: string;
  'data-role'?: string;
  controlWrapperClassName?: string;
};

export const BaseFilter = ({
  filterConfig,
  isInline,
  onChange,
  arrowConfig,
  cancelLabel,
  'data-role': dataRole,
  controlWrapperClassName
}: BaseFilterProps) => {
  const currentFilterData = useFiltersCtxStore('currentFilterData');
  return (
    <>
      {filterConfig.map(
        ({
          label,
          key,
          options,
          disabled = false,
          Component,
          componentProps,
          selectClassName,
          automationTestsClassName
        }) => (
          <FilterDropdownWrapper
            key={`filter-${key}`}
            isInline={isInline}
            arrowConfig={arrowConfig}
            filterKey={key}
            cancelLabel={cancelLabel}
            label={label}
            value={currentFilterData[key]}
            // value='dtRange'
            currentFilterData={currentFilterData}
            disabled={disabled}
            options={options}
            onChange={onChange}
            data-role={dataRole || automationTestsClassName}
            Component={Component}
            componentProps={componentProps}
            selectClassName={selectClassName}
            wrapperClassName={controlWrapperClassName}
          />
        )
      )}
    </>
  );
};
