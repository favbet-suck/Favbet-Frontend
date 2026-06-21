import { Box, Label, Select } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

export const SelectField = ({
  label,
  'data-role': dataRole,
  classNames = {},
  ...props
}) => {
  const { t } = useI18n();
  const { inputContainerClassName = '', inputLabelClassName = '' } = classNames;
  return (
    <Box direction="column" className={inputContainerClassName} gap="s">
      {label && (
        <Label
          color="input_label_txt"
          className={inputLabelClassName}
          data-role={`${label}-label`}
        >
          {t(label)}
        </Label>
      )}
      <Select size="s" {...props} />
    </Box>
  );
};
