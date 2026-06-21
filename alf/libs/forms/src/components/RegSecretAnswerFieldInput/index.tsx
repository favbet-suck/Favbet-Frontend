import { ComponentProps } from 'react';
import { useFormContext } from 'react-hook-form';
import InputField from '../../common/InputField';

const RegSecretAnswerFieldInput = ({
  disabled,
  ...props
}: ComponentProps<typeof InputField>) => {
  const { watch } = useFormContext();
  const secretQuestion = watch('secretQuestion');

  return <InputField disabled={disabled ?? !secretQuestion} {...props} />;
};

export default RegSecretAnswerFieldInput;
