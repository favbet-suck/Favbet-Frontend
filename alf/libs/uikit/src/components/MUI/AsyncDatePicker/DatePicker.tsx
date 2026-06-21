import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { ThemeProvider } from '@mui/material';
import { AdapterLuxon } from '@mui/x-date-pickers/AdapterLuxon';
import { DateField } from '@mui/x-date-pickers/DateField';
import { DatePicker as OriginalDatePicker } from '@mui/x-date-pickers/DatePicker';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider/LocalizationProvider';
import { MobileDatePicker } from '@mui/x-date-pickers/MobileDatePicker';
import { DateTime } from 'luxon';
import { useI18nStore } from '@namespace/i18n/src/store/store';
import { CalendarHeader } from './components/CalendarHeader';
import { DatePickerTextField } from './components/DatePickerTextField';
import { KeyboardPickerTextField } from './components/KeyboardPickerTextField';
import { MonthCalendarButton } from './components/MonthCalendarButton';
import { PickersActionBar } from './components/PickersActionBar';
import { PickersDay } from './components/PickersDay';
import { Toolbar } from './components/Toolbar';
import { YearCalendarButton } from './components/YearCalendarButton';
import getDefaultMaterialTheme from './theme';
import type { AsyncPickerProps } from './type';
import { formatToDateTime, getDocumentDirection } from './utils';

const DatePicker: FC<AsyncPickerProps> = (props) => {
  const {
    isDialog = true,
    isInline = false,
    intentType,
    isKeyboard,
    referenceDate,
    slotProps,
    okLabel,
    cancelLabel,
    variant,
    onDialogAccept,
    placeholder,
    onBlur,
    onOpen,
    value,
    format,
    inputDataRole,
    calendarButtonsConfig
  } = props;
  const direction = getDocumentDirection();
  const theme = getDefaultMaterialTheme({
    intentType,
    direction,
    calendarButtonsConfig
  });
  const language = useI18nStore('language');

  const PickerComponent = useMemo(() => {
    if (isKeyboard) {
      return DateField;
    }
    if (isDialog) {
      return MobileDatePicker;
    }
    if (isInline) {
      return DesktopDatePicker;
    }
    return OriginalDatePicker;
  }, [isKeyboard, isInline, isDialog]);

  // datepicker has it's own inner selected value, that changes on each
  // month or year selections before submitting. but it doesn't propagate
  // that value to all slots. that's why we have to create own state and
  // propagate that to other slots.
  const [innerSelectedDay, setInnerSelectedDay] = useState(referenceDate);

  const onSelectedDayChange = useCallback((date: DateTime<boolean>) => {
    setInnerSelectedDay(date);
  }, []);

  useEffect(() => {
    setInnerSelectedDay(referenceDate);
  }, [referenceDate]);

  return (
    <ThemeProvider theme={theme}>
      <LocalizationProvider
        key={language}
        dateAdapter={AdapterLuxon}
        adapterLocale={language}
      >
        <PickerComponent
          slots={{
            toolbar: Toolbar,
            calendarHeader: CalendarHeader,
            day: PickersDay,
            actionBar: PickersActionBar,
            yearButton: YearCalendarButton,
            monthButton: MonthCalendarButton,
            ...(isKeyboard
              ? {
                  textField: KeyboardPickerTextField
                }
              : {
                  textField: DatePickerTextField
                })
          }}
          dayOfWeekFormatter={(weekDay) =>
            weekDay.setLocale(language).toFormat('ccc').slice(0, 2)
          }
          onYearChange={onSelectedDayChange}
          onMonthChange={onSelectedDayChange}
          {...props}
          slotProps={{
            ...(slotProps || {}),
            toolbar: {
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-expect-error
              selectedDay: innerSelectedDay,
              ...(slotProps?.toolbar || {})
            },
            yearButton: {
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-expect-error
              selectedDay: innerSelectedDay,
              ...(slotProps?.yearButton || {})
            },
            monthButton: {
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-expect-error
              selectedDay: innerSelectedDay,
              ...(slotProps?.monthButton || {})
            },
            actionBar: {
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-expect-error
              okLabel,
              cancelLabel,
              variant,
              onAcceptHandler: onDialogAccept,
              ...(slotProps?.actionBar || {})
            },
            textField: {
              placeholder,
              onClick: onOpen,
              onBlur,
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-expect-error
              currentValue: formatToDateTime(value)?.toFormat(format!) || null,
              ...(slotProps?.textField || {}),
              inputProps: {
                'data-role': inputDataRole
              }
            }
          }}
        />
      </LocalizationProvider>
    </ThemeProvider>
  );
};

export default DatePicker;
