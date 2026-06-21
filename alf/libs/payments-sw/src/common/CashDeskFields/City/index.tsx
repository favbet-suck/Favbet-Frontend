import { FC } from 'react';
import { useFormContext } from 'react-hook-form';
import { getFormError } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { CityField } from '../CityField';

interface CityProps {
  name: string;
  rules?: unknown;
  cashdesk: number;
  walletHash: string;
  label?: string;
  placeholder?: string;
}

export const City: FC<CityProps> = ({
  name,
  rules = {},
  cashdesk,
  walletHash,
  label,
  placeholder,
  ...props
}) => {
  const { t, language } = useI18n();
  const methods = useFormContext();
  const {
    setValue,
    formState: { errors }
  } = methods;

  return (
    <CityField
      walletHash={walletHash}
      language={language}
      setValue={(value: string) =>
        setValue(name, value, { shouldValidate: true })
      }
      cashdesk={cashdesk}
      name="city"
      rules={rules}
      error={getFormError(name, errors, t)}
      label={label && t(label)}
      placeholder={placeholder && t(placeholder)}
      {...props}
    />
  );
};
