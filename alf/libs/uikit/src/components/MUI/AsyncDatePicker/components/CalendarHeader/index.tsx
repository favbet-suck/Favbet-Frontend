import { Box, IconButton, Typography } from '@mui/material';
import { ArrowLeftIcon, ArrowRightIcon } from '@mui/x-date-pickers/icons';
import { PickersCalendarHeaderProps } from '@mui/x-date-pickers/PickersCalendarHeader';
import { DateTime } from 'luxon';
import { useI18nStore } from '@namespace/i18n/src/store/store';
import { getDocumentDirection } from '../../utils';

export const CalendarHeader = (props: PickersCalendarHeaderProps<DateTime>) => {
  const { currentMonth, onMonthChange, view, maxDate, minDate } = props;
  const language = useI18nStore('language');

  if (view === 'year' || view === 'month') {
    return null;
  }
  const direction = getDocumentDirection();
  return (
    <Box
      alignItems="center"
      display="flex"
      flexDirection={direction === 'rtl' ? 'row-reverse' : 'row'}
      justifyContent="space-between"
      sx={{
        color: 'var(--txt_color_3)',
        margin: 'var(--b-spacing-xs) 0 var(--b-spacing-s)',
        minHeight: 48
      }}
    >
      <IconButton
        data-role="calendar-left-arrow"
        onClick={() => {
          const prevMonth = currentMonth?.minus({ month: 1 });

          onMonthChange(prevMonth, 'right');
        }}
        sx={{
          color:
            'var(--date-picker-modal-calendar-header-arrows-color, var(--accent_color_1))',
          padding: 'var(--b-spacing-s)'
        }}
        disabled={
          currentMonth.month === minDate.month &&
          currentMonth.year === minDate.year
        }
      >
        <ArrowLeftIcon />
      </IconButton>
      <Typography
        data-role="calendar-selected-month-and-year-title"
        variant="body1"
        textTransform="uppercase"
        fontWeight="bold"
        color="var(--date-picker-modal-calendar-header-month-color)"
      >
        {currentMonth.setLocale(language).toFormat('LLLL yyyy')}
      </Typography>
      <IconButton
        data-role="calendar-right-arrow"
        onClick={() => {
          const nextMonth = currentMonth?.plus({ month: 1 });

          onMonthChange(nextMonth, 'left');
        }}
        sx={{
          color:
            'var(--date-picker-modal-calendar-header-arrows-color, var(--accent_color_1))',
          padding: 'var(--b-spacing-s)'
        }}
        disabled={
          currentMonth.month === maxDate.month &&
          currentMonth.year === maxDate.year
        }
      >
        <ArrowRightIcon />
      </IconButton>
    </Box>
  );
};
