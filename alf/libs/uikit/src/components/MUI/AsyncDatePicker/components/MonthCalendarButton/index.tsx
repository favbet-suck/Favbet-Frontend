import { forwardRef } from 'react';
import { Box } from '@mui/material';
import {
  PickersMonth,
  PickersMonthProps
} from '@mui/x-date-pickers/MonthCalendar/PickersMonth';
import { DateTime } from 'luxon';
import { useI18nStore } from '@namespace/i18n/src/store/store';

export const MonthCalendarButton = forwardRef(
  (props: PickersMonthProps, ref) => {
    const { children, selectedDay, ...restProps } =
      props as PickersMonthProps & {
        selectedDay?: DateTime;
      };
    const language = useI18nStore('language');

    const currentMonth = DateTime.fromFormat(children as string, 'LLL', {
      locale: language
    });
    const isSelectedMonth = selectedDay?.month === currentMonth.month;

    return (
      <Box ref={ref}>
        <PickersMonth
          {...restProps}
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          sx={{
            color: isSelectedMonth
              ? 'var(--accent_color_4)'
              : 'var(--txt_color_3)',

            '& .MuiPickersMonth-monthButton': {
              ...(isSelectedMonth
                ? {
                    color: 'var(--accent_color_4)',
                    fontWeight: 500,
                    fontSize: '1.5rem',
                    margin: '10px 0',
                    lineHeight: '1rem',
                    padding: 0
                  }
                : {
                    color: 'var(--txt_color_3)',
                    fontWeight: 400,
                    fontSize: '1rem',
                    lineHeight: '1.75rem'
                  }),

              '&:hover': {
                backgroundColor: 'unset'
              },
              '&.Mui-disabled:disabled': {
                color: 'var(--txt_color_6)',
                opacity: 0.6
              }
            }
          }}
        >
          {children}
        </PickersMonth>
      </Box>
    );
  }
);
