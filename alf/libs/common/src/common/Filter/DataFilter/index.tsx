import { useState } from 'react';
import clsx from 'clsx';
import { Button } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import type { DateSelectArrowConfig } from '../../DateSelect/types';
import { useFiltersCtxStore } from '../store';
import type { FilterData } from '../store/types';
import type { FilterConfig } from '../types';
import { isFilterValid } from '../utils';
import { BaseFilter } from './BaseFilter';
import { ShowFilterButton } from './ShowFilterButton';

import styles from './index.module.css';

type DataFilterProps = {
  filterConfig: FilterConfig;
  onSet: () => void;
  onChange: (val: FilterData) => void;
  containerClassName?: string;
  filterClassName?: string;
  filterButtonClassName?: string;
  applyBtnClassName?: string;
  controlWrapperClassName?: string;
  cancelLabel?: string;
  arrowConfig?: DateSelectArrowConfig;
  'data-role'?: string;
  selectedIconClassName?: string;
};

export const DataFilter = ({
  filterConfig,
  onSet,
  onChange,
  containerClassName,
  filterClassName,
  filterButtonClassName,
  applyBtnClassName,
  controlWrapperClassName,
  cancelLabel,
  arrowConfig,
  'data-role': dataRole,
  selectedIconClassName = ''
}: DataFilterProps) => {
  const { isDesktop, isMobile } = useDeviceStore();
  const { isNeedShowFilterCounts = true } = useOtherSettings();
  const [isShowFilter, setIsShowFilter] = useState(false);
  const isChangedSinceApplied = useFiltersCtxStore('isChangedSinceApplied');
  const changesCountFromInitial = useFiltersCtxStore('changesCountFromInitial');
  const currentFilterData = useFiltersCtxStore('currentFilterData');

  const { t } = useI18n();
  const filterDataRole = dataRole && `${dataRole}-filter`;

  // the view of filter depends on this parameter,
  // if it is false then filter will open/close by button like on mob version,
  // otherwise all fields in filter will be in a row like on desktop
  const isInline = !(
    isMobile ||
    filterConfig.length > 5 ||
    (filterConfig.length > 2 && !isDesktop)
  );
  const isFilterVisible = isShowFilter || isInline;

  return (
    <>
      {!isFilterVisible && (
        <ShowFilterButton
          label={
            changesCountFromInitial && isNeedShowFilterCounts
              ? t('personalOffice.filter.showFiltersCount', [
                  changesCountFromInitial
                ])
              : t('personalOffice.filter.showFilters')
          }
          changesCount={changesCountFromInitial}
          isNeedShowFilterCounts={isNeedShowFilterCounts}
          onClick={() => setIsShowFilter(true)}
          className={filterButtonClassName}
          selectedIconClassName={selectedIconClassName}
        />
      )}

      <div
        className={clsx(
          containerClassName,
          isFilterVisible ? styles.showContainer : styles.hideContainer
        )}
      >
        {!isInline && (
          <ShowFilterButton
            label={t('personalOffice.filter.hideFilters')}
            onClick={() => setIsShowFilter(false)}
            className={filterButtonClassName}
          />
        )}
        <div
          data-role="data-filter-base"
          className={clsx(
            isInline ? styles.filterInline : styles.filter,
            filterClassName
          )}
        >
          <BaseFilter
            {...{
              filterConfig,
              isInline,
              onChange,
              arrowConfig,
              cancelLabel,
              'data-role': filterDataRole,
              controlWrapperClassName
            }}
          />
          <div
            className={clsx([
              isInline && styles.filterGroupInline,
              controlWrapperClassName
            ])}
          >
            <Button
              data-role={dataRole && `${dataRole}-btn-apply`}
              size="l"
              actionType="color1"
              intent="primary"
              className={clsx([styles.applyFiltersButton, applyBtnClassName])}
              onClick={() => {
                setIsShowFilter(false);
                onSet();
              }}
              disabled={
                !isChangedSinceApplied || !isFilterValid(currentFilterData)
              }
            >
              {t('personalOffice.filter.applyFilters')}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};
