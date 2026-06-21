import { Box, Typography } from '@mui/material';
import { DatePickerToolbarProps } from '@mui/x-date-pickers/DatePicker';
import { DateTime } from 'luxon';
import { useI18nStore } from '@namespace/i18n/src/store/store';
import { Icon } from '@namespace/icons2';

export const Toolbar = (props: DatePickerToolbarProps<DateTime>) => {
  const { value, onViewChange, selectedDay, view } =
    props as DatePickerToolbarProps<DateTime> & {
      selectedDay: DateTime;
    };
  const language = useI18nStore('language');
  const currentDate = value || selectedDay || null;
  const isYearView = view === 'year';

  return (
    <Box
      alignItems="flex-start"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      sx={{
        backgroundColor: 'var(--bg_color_2)',
        color: 'var(--txt_color_6)',
        gridColumn: '1',
        gridRow: '1',
        minHeight: 100,
        padding: { xs: '0 var(--b-spacing-m)', sm: '0 var(--b-spacing-ms)' }
      }}
    >
      <Box
        display="flex"
        alignItems="center"
        onClick={() => {
          if (!isYearView) {
            onViewChange('year');
          }
        }}
        sx={{
          cursor: isYearView ? 'default' : 'pointer',
          gap: 'var(--b-spacing-xs)'
        }}
      >
        <Typography variant="subtitle1" fontWeight="bold">
          {currentDate?.year}
        </Typography>
        {!isYearView && <Icon name="icons/general/action/edit" size="xs" />}
      </Box>

      <Typography
        variant="h4"
        fontWeight="bold"
        textTransform="uppercase"
        color="var(--txt_color_4)"
        fontSize="32px"
      >
        {`${currentDate?.setLocale(language).toFormat('ccc').slice(0, 2)}, ${currentDate
          ?.setLocale(language)
          .toFormat('dd MMMM')}`}
      </Typography>
    </Box>
  );
};
