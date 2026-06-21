import {
  PickersDay as PickersDayComponent,
  PickersDayProps
} from '@mui/x-date-pickers/PickersDay';
import { DateTime } from 'luxon';

export const PickersDay = (props: PickersDayProps<DateTime>) => (
  <PickersDayComponent {...props} disableRipple={true} />
);
