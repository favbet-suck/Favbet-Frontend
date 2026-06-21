import { AText, Tooltip } from '@alf/uikit';

type FormFieldErrorProps = {
  children: React.ReactNode;
  withTooltip?: boolean;
  'data-role'?: string;
  warning?: boolean;
  className?: string;
};

const FormFieldError = ({
  children,
  withTooltip,
  'data-role': dataRole,
  warning,
  className = ''
}: FormFieldErrorProps) => {
  return (
    <>
      {withTooltip ? (
        <Tooltip className={className}>{children}</Tooltip>
      ) : (
        <AText
          data-role={dataRole}
          size="s"
          color={warning ? 'input_warning_txt' : 'input_error_txt'}
          className={className}
        >
          {children}
        </AText>
      )}
    </>
  );
};

export default FormFieldError;
