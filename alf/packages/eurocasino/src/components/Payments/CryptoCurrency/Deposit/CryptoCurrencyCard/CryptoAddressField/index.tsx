import { FC } from 'react';
import { InputCopy } from '@alf/uikit';
import { Control } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';

type CryptoAddressFieldProps = {
  name: string;
  label: string;
  value?: string;
  classNames?: Record<string, string>;
};

const CryptoAddressField: FC<CryptoAddressFieldProps> = ({
  name,
  value = '',
  label,
  classNames = {},
  ...props
}) => {
  const { t } = useI18n();
  return (
    <Control id={name} label={label} classNames={classNames}>
      <InputCopy
        {...props}
        value={value}
        tooltipText={t('input.copy.tooltip')}
        tooltipColor="po_txt_color_1"
      />
    </Control>
  );
};

export default CryptoAddressField;
