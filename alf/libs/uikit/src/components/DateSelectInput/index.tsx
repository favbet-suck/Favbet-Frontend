import React, { FC } from 'react';
import clsx from 'clsx';
import { DateTime } from 'luxon';
import { COLOR_SCHEME } from '../../constants';
import { AText } from '../AText';
import { Box } from '../Box';
import { formatToDateTime } from '../MUI/AsyncDatePicker/utils';
import { DateSelect } from './components/DateSelect';
import { DateSelectInputProps } from './types';

import styles from './index.module.css';

export const DateSelectInput: FC<DateSelectInputProps> = ({
  label = '',
  date = null,
  minDate,
  maxDate,
  error = false,
  className = '',
  disabled = false,
  labelClassName = '',
  size = 's',
  arrowSize = 's',
  labelSize = 'm',
  onChange = () => {},
  intentType = COLOR_SCHEME.PRIMARY,
  'data-role': dataRole,
  bottomElement = null,
  dayPlaceholder,
  monthPlaceholder,
  yearPlaceholder,
  hasDesktopSelect = false
}) => {
  const formattedMinDate = (
    formatToDateTime(minDate) || DateTime.fromJSDate(new Date('1900-01-01'))
  ).startOf('day');
  const formattedMaxDate = (
    formatToDateTime(maxDate) || DateTime.fromJSDate(new Date('2100-01-01'))
  ).startOf('day');

  return (
    <Box className={className} direction="column">
      {label && (
        <Box
          direction="column"
          bottom="s"
          className={clsx(styles.label, labelClassName)}
          data-role={dataRole && `${dataRole}-label`}
        >
          <AText size={labelSize} breed="R">
            {label}
          </AText>
        </Box>
      )}
      <DateSelect
        date={formatToDateTime(date)}
        onChange={onChange}
        minDate={formattedMinDate}
        maxDate={formattedMaxDate}
        disabled={disabled}
        intentType={intentType}
        size={size}
        arrowSize={arrowSize}
        error={error}
        data-role={dataRole}
        dayPlaceholder={dayPlaceholder}
        monthPlaceholder={monthPlaceholder}
        yearPlaceholder={yearPlaceholder}
        hasDesktopSelect={hasDesktopSelect}
      />
      {bottomElement}
    </Box>
  );
};
