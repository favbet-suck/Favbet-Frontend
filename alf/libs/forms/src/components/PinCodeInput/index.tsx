import { FocusEvent, useCallback, useEffect } from 'react';
import { RegisterOptions, useFormContext } from 'react-hook-form';
import InputField from '../../common/InputField';
import { usePinParsingFlow } from './hooks/usePinParsingFlow';
import { complexValidator, getPinType, isPinCode } from './utils';

type PinCodeInputProps = {
  name: string;
  rules?: RegisterOptions;
  isForAllCountries?: boolean;
  parseOnBlur?: boolean;
  onBlur?: (data?: unknown) => void;
  externalValidator?: (
    value: string,
    parser: unknown
  ) => Promise<{ error: boolean }>;
  [key: string]: unknown;
};

const PinCodeInput = ({
  rules = {},
  isForAllCountries = false,
  parseOnBlur = false,
  onBlur = () => {},
  externalValidator,
  ...props
}: PinCodeInputProps) => {
  const methods = useFormContext();
  const { watch, setValue, register } = methods;

  const chosenCountry = watch('country');

  const parsingProcess = usePinParsingFlow({
    name: props.name
  });

  useEffect(() => {
    register('pinType');
  }, [register]);

  useEffect(() => {
    const pinType = getPinType(chosenCountry);
    setValue('pinType', pinType);
  }, [chosenCountry, setValue]);

  const handleBlur = useCallback(
    (e: FocusEvent<HTMLInputElement>) => {
      if (parseOnBlur) {
        parsingProcess.start(onBlur);
      } else {
        onBlur?.(e);
      }
    },
    [parseOnBlur, parsingProcess, onBlur]
  );

  if (isForAllCountries || isPinCode(chosenCountry)) {
    return (
      <InputField
        rules={{
          ...rules,
          ...complexValidator({
            externalValidator,
            country: watch('country'),
            parser: parsingProcess.parser.run
          })
        }}
        {...props}
        onBlur={handleBlur}
      />
    );
  }
  return null;
};

export default PinCodeInput;
