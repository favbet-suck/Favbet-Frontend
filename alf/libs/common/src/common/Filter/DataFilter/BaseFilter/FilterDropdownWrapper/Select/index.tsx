import { useMemo } from 'react';
import { AText, Box, Select } from '@alf/uikit';
import type { SelectProps } from '@alf/uikit/src/components/Select/types';
import { useI18n } from '@namespace/i18n';
import type { DateSelectArrowConfig } from '../../../../../DateSelect/types';
import type { FilterOption } from '../../../../types';

import styles from './index.module.css';

type FilterSelectProps = {
  label: string;
  options: FilterOption[];
  onChange: SelectProps['onChange'];
  isDesktop: boolean;
  disabled: boolean;
  arrowConfig?: DateSelectArrowConfig;
  value: string;
  'data-role'?: string;
  selectClassName?: string;
};

export const FilterSelect = ({
  label,
  options,
  onChange,
  isDesktop,
  disabled,
  arrowConfig,
  value,
  'data-role': dataRole,
  selectClassName
}: FilterSelectProps) => {
  const { t } = useI18n();
  const newOptions = useMemo(
    () =>
      options.map(({ label: title, value: v, iconElement = undefined }) => ({
        title: t(title),
        value: String(v),
        iconElement
      })),
    [options, t]
  );
  const { filterArrowName = 'icons/general/nav/dropdown_down', arrowSize } =
    arrowConfig ?? {};

  return (
    <Box bottom="s" direction="column">
      <AText
        data-role={dataRole && `${dataRole}-label`}
        className={styles.text}
        color="po_txt_color_1"
      >
        {t(label)}
      </AText>
      <Select
        options={newOptions}
        iconDropDownName={filterArrowName}
        arrowSize={arrowSize}
        data-role={dataRole}
        size="s"
        className={selectClassName}
        value={value}
        disabled={disabled}
        onChange={onChange}
        isDesktop={isDesktop}
      />
    </Box>
  );
};
