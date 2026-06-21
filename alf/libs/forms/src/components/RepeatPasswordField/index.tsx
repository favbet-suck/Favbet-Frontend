import { ComponentProps } from 'react';
import { useFormContext } from 'react-hook-form';
import { compareValidator } from '@alf/validators';
import InputField from '../../common/InputField';

type RepeatPasswordFieldProps = ComponentProps<typeof InputField> & {
  compareTo?: string;
};

const RepeatPasswordField = ({
  name,
  rules = {},
  compareTo = 'newPassword',
  ...props
}: RepeatPasswordFieldProps) => {
  const { watch } = useFormContext();

  return (
    <InputField
      name={name}
      rules={{
        ...rules,
        ...compareValidator(
          // todo recheck why 'newPassword' is hardcoded
          () => watch(compareTo, null),
          'personalOffice.profile.changePassword.comparePasswords'
        )
      }}
      {...props}
    />
  );
};

export default RepeatPasswordField;
