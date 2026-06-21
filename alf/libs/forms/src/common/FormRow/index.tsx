import { Box, Label } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

type ClassNames = {
  containerClassName?: string;
  wrapperClassName?: string;
  labelClassName?: string;
};

type FormRowProps = {
  name: string;
  type: string;
  classNames?: ClassNames;
  label?: string;
  children: React.ReactNode;
  'data-role'?: string;
};

const FormRow = ({
  name,
  type,
  classNames = {},
  label = '',
  children,
  'data-role': dataRole
}: FormRowProps) => {
  const { t } = useI18n();
  const {
    containerClassName = '',
    wrapperClassName = '',
    labelClassName = ''
  } = classNames;
  const id = `wrapper-${name || type}`;

  return (
    <Box direction="column" key={id} className={wrapperClassName}>
      {label && (
        <Label
          data-role={dataRole && `${dataRole}-label`}
          htmlFor={id}
          className={labelClassName}
        >
          {t(label)}
        </Label>
      )}
      <Box className={containerClassName}>{children}</Box>
    </Box>
  );
};

export default FormRow;
