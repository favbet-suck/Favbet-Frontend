import { useCallback, useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { useI18n } from '@namespace/i18n';
import DatePickerFormWrapper from '../../common/DatePickerFormWrapper';
import useCustomError from '../../hooks/useCustomError';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import { DateOffset } from '../../types';
import getFormError from '../../utils/getFormError';

type RegDatePickerFieldProps = {
  name: string;
  label?: string;
  format?: string;
  placeholder?: string;
  formProps?: {
    minDateOffset?: DateOffset | number;
    maxDateOffset?: DateOffset | number;
  };
  rules?: Record<string, unknown>;
  classNames?: Record<string, string>;
  disabled?: boolean;
  customError?: string;
  onClick?: (name: string) => void;
  'data-role'?: string;
  size?: string;
  controlOpenExecution?: React.ComponentProps<
    typeof DatePickerFormWrapper
  >['controlOpenExecution'];
  isTypeSelect?: boolean;
  isOnChangeValidation?: boolean;
  hasDesktopSelect?: boolean;
};

const RegDatePickerField = ({
  name,
  label = '',
  format = '',
  placeholder = '',
  formProps = {},
  rules = {},
  classNames = {},
  disabled = false,
  customError = '',
  onClick,
  'data-role': dataRole,
  size,
  controlOpenExecution,
  isTypeSelect,
  isOnChangeValidation = false,
  hasDesktopSelect = false
}: RegDatePickerFieldProps) => {
  const { minDateOffset = 0, maxDateOffset = 0 } = formProps;
  const { t, f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const methods = useFormContext();
  const {
    control,
    watch,
    formState: { errors },
    clearErrors,
    setError
  } = methods;
  const { errorMessage, customErrorHandler } = useCustomError(customError);

  const minDate = useMemo(
    () => f.getDateTime().minus(minDateOffset).toJSDate(),
    [f, minDateOffset]
  );
  const maxDate = useMemo(
    () => f.getDateTime().minus(maxDateOffset).toJSDate(),
    [f, maxDateOffset]
  );

  const dt = watch(name);
  const date = useMemo(() => {
    if (dt) {
      return f
        .getDateTime({
          date: dt,
          format: DATE_FORMATS_TYPES.CLIENT_API,
          fromUTC: false // UA-4963
        })
        .toJSDate();
    }
    return f.getDateTime().minus(maxDateOffset).toJSDate();
  }, [dt, f, DATE_FORMATS_TYPES, maxDateOffset]);

  useOnChangeValidate({ name, isOnChangeValidation });

  const handleEvent = useCallback<
    React.ComponentProps<typeof DatePickerFormWrapper>['onChange']
  >(
    (newDate) => {
      if (typeof newDate !== 'object') {
        return newDate || '';
      }

      return f
        .getDateTime({ date: newDate, withTZ: false })
        .toFormat(DATE_FORMATS_TYPES.CLIENT_API);
    },
    [DATE_FORMATS_TYPES, f]
  );

  const handleClick = useCallback(() => {
    if (onClick) {
      onClick(name);
    }

    customErrorHandler();
  }, [onClick, name, customErrorHandler]);

  const messagePrefix = isTypeSelect ? 'dateSelect' : 'datePicker';

  return (
    <DatePickerFormWrapper
      data-role={dataRole}
      cancelLabel={t('datePicker.cancel') || 'cancel'}
      okLabel={t('datePicker.ok') || 'ok'}
      name={name}
      label={t(label)}
      placeholder={t(placeholder)}
      date={watch(name) ? date : undefined}
      format={format || DATE_FORMATS_TYPES.CLIENT_API}
      onChange={handleEvent}
      onClick={handleClick}
      clearErrors={clearErrors}
      minDate={minDate}
      maxDate={maxDate}
      control={control}
      rules={{ ...rules }}
      error={getFormError(name, errors, t) || t(errorMessage)}
      size={size}
      disabled={Boolean(disabled)}
      setError={setError}
      minDateMessage={t(`${messagePrefix}.error.dateBeforeMinimalDate`)}
      maxDateMessage={t(`${messagePrefix}.error.dateAfterMaximalDate`)}
      dayPlaceholder={t('dateSelect.selectPlaceholder.day')}
      monthPlaceholder={t('dateSelect.selectPlaceholder.month')}
      yearPlaceholder={t('dateSelect.selectPlaceholder.year')}
      controlOpenExecution={controlOpenExecution}
      isTypeSelect={isTypeSelect}
      hasDesktopSelect={hasDesktopSelect}
      {...classNames}
    />
  );
};

export default RegDatePickerField;
