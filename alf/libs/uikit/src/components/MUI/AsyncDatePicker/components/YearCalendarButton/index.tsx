import { forwardRef } from 'react';
import { Box } from '@mui/material';
import {
  PickersYear,
  PickersYearProps
} from '@mui/x-date-pickers/YearCalendar/PickersYear';
import { DateTime } from 'luxon';

export const YearCalendarButton = forwardRef((props: PickersYearProps, ref) => {
  const { children, selectedDay, ...restProps } = props as PickersYearProps & {
    selectedDay?: DateTime;
  };

  const isSelectedYear = selectedDay?.year.toString() === children;

  return (
    <Box ref={ref}>
      <PickersYear
        {...restProps}
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        sx={{
          '& .MuiPickersYear-yearButton': {
            ...(isSelectedYear
              ? {
                  color: 'var(--accent_color_4)',
                  fontWeight: 500,
                  fontSize: '1.5rem',
                  margin: '10px 0',
                  padding: 0
                }
              : {
                  color: 'var(--txt_color_3)',
                  fontWeight: 400,
                  fontSize: '1rem',
                  margin: 0
                }),
            height: 40,
            '&:hover': {
              backgroundColor: 'unset'
            }
          }
        }}
        slotProps={{
          yearButton: {}
        }}
      >
        {children}
      </PickersYear>
    </Box>
  );
});
