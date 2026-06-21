import { DatePickerProps } from '@mui/x-date-pickers/DatePicker';
import { DateTime } from 'luxon';
import { CalendarButtonsConfig } from './theme';

export type AsyncPickerProps = DatePickerProps<DateTime> & {
  isDialog?: boolean;
  isInline?: boolean;
  intentType?: string;
  isKeyboard?: boolean;
  okLabel?: string;
  cancelLabel?: string;
  onDialogAccept?: (d: DateTime | null) => void;
  variant?: 'dialog' | 'inline';
  placeholder?: string;
  onBlur?: () => void;
  inputDataRole?: string;
  'data-role'?: string;
  calendarButtonsConfig?: CalendarButtonsConfig;
};
