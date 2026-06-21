import { useCallback, useMemo, useState } from 'react';
import { TextField, TextFieldProps } from '@mui/material';
import { DateTime } from 'luxon';
import { useRifm } from 'rifm';
import { maskedDateFormatter } from './utils';

interface IValidation {
  validationError?: string | null;
}

// in this component we completely override default MUI DatePicker
// TextField component behavior to provide custom masking and validation
// in order to make it work as we need
// rifm is used by Material UI to provide masking
export const KeyboardPickerTextField = (
  props: TextFieldProps & {
    format: string;
    currentValue?: string;
    ownerState: {
      format: string;
      minDate?: DateTime;
      maxDate?: DateTime;
      onChange: (date: DateTime | null, validation: IValidation) => void;
    };
  }
) => {
  const { currentValue, placeholder, ownerState, sx, error, onBlur } = props;
  const { format, onChange, minDate, maxDate } = ownerState;

  const [innerInputValue, setInnerInputValue] = useState(currentValue || '');

  const formatter = useMemo(
    () => maskedDateFormatter(format, placeholder),
    [format, placeholder]
  );

  const onChangeHandler = useCallback(
    (dateString: string) => {
      setInnerInputValue(dateString);

      const validation: IValidation = {
        validationError: null
      };

      const formattedDate = dateString
        ? DateTime.fromFormat(dateString, format)
        : null;

      if (dateString && (!formattedDate || !formattedDate.isValid)) {
        validation.validationError = 'invalidDate';
      } else if (
        dateString &&
        formattedDate &&
        minDate &&
        formattedDate.diff(minDate).milliseconds < 0
      ) {
        validation.validationError = 'minDate';
      } else if (
        dateString &&
        formattedDate &&
        maxDate &&
        formattedDate.diff(maxDate).milliseconds > 0
      ) {
        validation.validationError = 'maxDate';
      }

      onChange(formattedDate, validation);
    },
    [format, maxDate, minDate, onChange]
  );

  const rifmProps = useRifm({
    value: innerInputValue,
    onChange: onChangeHandler,
    format: formatter
  });

  return (
    <TextField
      variant="standard"
      sx={sx}
      value={rifmProps.value}
      onChange={rifmProps.onChange}
      onBlur={onBlur}
      placeholder={placeholder || format}
      error={!!error}
    />
  );
};
