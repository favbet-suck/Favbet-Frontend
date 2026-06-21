import { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import { Token } from '../../../../payments-sw';
import InputField from '../../common/InputField';

type TokenDependedFieldProps = {
  name: string;
  dependsOnName?: string;
  targetProperty?: string;
  userTokens?: Token[];
  [key: string]: unknown;
};

const TokenDependedField = ({
  name,
  dependsOnName = '',
  targetProperty = '',
  userTokens = [],
  ...props
}: TokenDependedFieldProps) => {
  const methods = useFormContext();
  const { watch, setValue } = methods;
  const selectedToken = watch(dependsOnName);

  useEffect(() => {
    if (userTokens?.length && selectedToken) {
      const foundToken = userTokens.find(
        (token) => token.paymentToken === selectedToken
      );

      if (foundToken?.paymentTokenObject) {
        const tokenObject: Record<string, unknown> =
          foundToken.paymentTokenObject;
        const prop = tokenObject[targetProperty];

        setValue(name, prop);
      }
    }
  }, [userTokens, selectedToken, setValue, name, targetProperty]);

  return (
    <InputField name={name} enableInstantFieldValidation={true} {...props} />
  );
};

export default TokenDependedField;
