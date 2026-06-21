import { useFormContext } from 'react-hook-form';
import { getFormError } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { CashDeskField } from '../CashDeskField';

interface CashDeskProps {
  name: string;
  rules: unknown;
  walletHash: string;
  amount: string;
  label: string;
  placeholder: string;
  isLoading: boolean;
  maxCashDesk: number;
}

export const CashDesk: React.FC<CashDeskProps> = ({
  name,
  rules,
  walletHash,
  amount,
  label,
  placeholder,
  ...props
}) => {
  const { t, language } = useI18n();
  const methods = useFormContext();
  const {
    watch,
    formState: { errors }
  } = methods;
  const cityWatch = watch('city');

  return (
    <CashDeskField
      walletHash={walletHash}
      language={language}
      amount={amount}
      cityId={cityWatch || ''}
      name={name}
      rules={rules}
      error={getFormError(name, errors, t)}
      label={t(label)}
      placeholder={t(placeholder)}
      {...props}
    />
  );
};
