import {
  Button as UIKitButton,
  ButtonActionTypes,
  ButtonIndents,
  ButtonSize
} from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type ButtonProps = {
  value: string;
  size?: ButtonSize;
  classNames?: {
    className?: string;
  };
  dataGmt?: string;
  disabled?: boolean;
  onClick?: () => void;
  intent?: ButtonIndents;
  actionType?: ButtonActionTypes;
  processing?: boolean;
  'data-role'?: string;
};

const Button = ({
  value,
  size = 'l',
  classNames = {},
  dataGmt = '',
  disabled = false,
  onClick = () => {},
  intent,
  actionType,
  processing,
  'data-role': dataRole,
  ...rest
}: ButtonProps) => {
  const { className = '' } = classNames;
  const { t } = useI18n();

  return (
    <UIKitButton
      onClick={onClick}
      type="button"
      disabled={disabled}
      data-gmt={dataGmt}
      size={size}
      className={`${styles.button} ${className}`}
      intent={intent}
      actionType={actionType}
      processing={processing}
      data-role={dataRole}
      {...rest}
    >
      {t(value)}
    </UIKitButton>
  );
};

export default Button;
