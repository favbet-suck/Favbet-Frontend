import { useFormContext } from 'react-hook-form';
import { createValidationRules } from '@alf/validators';
import { formValidationMap } from '../FormBuilder/validationMap';
import KeyboardDatePickerField from '../KeyboardDatePickerField';

const date = new Date();
let minDate = new Date(date.getFullYear(), date.getMonth(), 1);
const lowestMinDate = new Date(2021, 12, 1);
let maxDate = new Date(date.setFullYear(date.getFullYear() + 10));
const highestMaxDate = new Date(2060, 11, 31); // after 60 in "YY" year format luxon's formatting it to 1961 instead og 2061

const DATE_CUSTOM_ERROR = 'dateFieldError';
const DATE_FIELD = 'dateField';

type CardExpirationDateProps = {
  name?: string;
  isMinDateCardCheckDisabled?: boolean;
  isMaxDateCardCheckDisabled?: boolean;
  validationTypes?: string[];
};

const CardExpirationDate = ({
  name = '',
  isMinDateCardCheckDisabled = false,
  isMaxDateCardCheckDisabled = false,
  validationTypes,
  ...props
}: CardExpirationDateProps) => {
  minDate = isMinDateCardCheckDisabled ? lowestMinDate : minDate;
  maxDate = isMaxDateCardCheckDisabled ? highestMaxDate : maxDate;

  const { clearErrors } = useFormContext();

  const handleDateFieldBlur = (
    setErrorType: ReturnType<typeof useFormContext>['setError'],
    currentError: string
  ) => {
    if (!currentError) {
      return clearErrors([name, DATE_FIELD]);
    }

    return setErrorType(DATE_FIELD, {
      type: DATE_CUSTOM_ERROR,
      message: currentError
    });
  };

  return (
    <KeyboardDatePickerField
      name={name}
      minDate={minDate}
      maxDate={maxDate}
      dateFormat="MM/yy"
      dateValueFormat="MM/yy"
      onBlur={handleDateFieldBlur}
      customFieldName={DATE_FIELD}
      rules={createValidationRules(validationTypes, formValidationMap)}
      {...props}
    />
  );
};

export default CardExpirationDate;
