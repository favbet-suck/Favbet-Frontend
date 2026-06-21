import { FC, useCallback, useMemo, useRef } from 'react';
import { clsx } from 'clsx';
import { Box } from '../../../../../Box';
import { MultiSelectContentProps } from '../../../../types';
import { ContentGroups } from './components/ContentGroups';
import { ContentRow } from './components/ContentRow';
import { ContentRows } from './components/ContentRows';
import { SearchRow } from './components/SearchRow';

import styles from './index.module.css';

const SELECT_ALL = '$$SELECT_ALL$$';

export const MultiSelectContent: FC<MultiSelectContentProps> = ({
  t,
  options,
  groupBy,
  groupsData,
  value,
  onChange,
  searchPlaceholder,
  size,
  hasSearch,
  isInlineSearch,
  searchValue,
  onSearchValueChange,
  className,
  classNames,
  showSelectAll,
  'data-role': dataRole,
  intentType
}) => {
  const contentRef = useRef<HTMLElement>(null);
  const selectAllTitle = t('uikit.multiSelect.content.selectAll');
  const values = useMemo(() => options.map((o) => o.value), [options]);

  const onRowSelect = useCallback(
    (rowValue: string, isSelected: boolean) => {
      let newSortedValue: string[];

      if (rowValue === SELECT_ALL) {
        newSortedValue = isSelected ? values : [];
      } else {
        const newValue = isSelected
          ? [...value, rowValue]
          : value.filter((v) => v !== rowValue);

        // sort according to initial `options` order
        newSortedValue = values.filter((v) => newValue.includes(v));
      }

      onChange({ value: newSortedValue });
    },
    [onChange, value, values]
  );

  const contentProps = {
    options,
    groupsData,
    value,
    onRowSelect,
    size,
    classNames,
    intentType,
    'data-role': dataRole
  };

  return (
    <Box
      direction="column"
      className={clsx(
        styles.general,
        (styles as Record<string, string>)[intentType],
        className,
        styles[size]
      )}
      ref={contentRef}
    >
      {hasSearch && !isInlineSearch && (
        <SearchRow
          searchValue={searchValue}
          onSearchValueChange={onSearchValueChange}
          placeholder={searchPlaceholder}
          size={size}
          contentRef={contentRef}
        />
      )}
      {showSelectAll && (
        <ContentRow
          key={SELECT_ALL}
          value={SELECT_ALL}
          title={selectAllTitle}
          // dangerous but effective assumption
          isActive={value.length === values.length}
          onChange={onRowSelect}
          size={size}
          intentType={intentType}
          data-role={dataRole}
        />
      )}
      {groupBy != null ? (
        <ContentGroups {...contentProps} groupBy={groupBy} />
      ) : (
        <ContentRows {...contentProps} />
      )}
    </Box>
  );
};
