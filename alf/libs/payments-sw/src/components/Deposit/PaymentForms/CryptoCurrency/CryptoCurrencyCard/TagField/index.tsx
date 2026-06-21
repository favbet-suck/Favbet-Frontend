import { FC } from 'react';
import { InputCopy } from '@alf/uikit';
import { Control } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';

type TagFieldProps = {
  label: string;
  value?: string;
  classNames?: Record<string, string>;
};

const TagField: FC<TagFieldProps> = ({
  value = '',
  label,
  classNames = {},
  ...props
}) => {
  const { t } = useI18n();
  return (
    <Control label={label} classNames={classNames}>
      <InputCopy
        {...props}
        value={value}
        tooltipText={t('input.copy.tooltip')}
      />
    </Control>
  );
};

export default TagField;
