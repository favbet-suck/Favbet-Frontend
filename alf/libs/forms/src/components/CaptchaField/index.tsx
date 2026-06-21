import { ReactElement } from 'react';
import { RegisterOptions } from 'react-hook-form';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Captcha } from '../../common/Captcha';
import InputField from '../../common/InputField';

type ClassNames = {
  wrapperClassName?: string;
  labelClassName?: string;
  captchaClassName?: string;
  inputClassName?: string;
};

type CaptchaFieldProps = {
  name: string;
  label?: string;
  inputLabel?: string | ReactElement;
  rules?: RegisterOptions;
  classNames?: ClassNames;
  errorCode?: string;
  [key: string]: unknown;
};

const CaptchaField = ({
  name,
  label = '',
  inputLabel = '',
  rules = {},
  classNames = {},
  errorCode = '',
  ...props
}: CaptchaFieldProps) => {
  const { t } = useI18n();

  return (
    <Box className={classNames.wrapperClassName} direction="column">
      {label && <AText className={classNames.labelClassName}>{t(label)}</AText>}
      <Captcha
        errorCode={errorCode}
        wrapperClassName={classNames.captchaClassName}
      />
      <InputField
        name={name}
        rules={rules}
        classNames={{ inputClassName: classNames.inputClassName }}
        label={inputLabel}
        {...props}
      />
    </Box>
  );
};

export default CaptchaField;
