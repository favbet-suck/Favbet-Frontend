import { Button } from '@alf/uikit';
import type {
  ActionTypes,
  Indents
} from '@alf/uikit/src/components/Button/types';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import { useAddSearchParams } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';

type LoginButtonProps = {
  className?: string;
  actionType?: ActionTypes;
  intent?: Indents;
};

const LoginButton = ({
  className = '',
  actionType = 'color4',
  intent = 'primary'
}: LoginButtonProps) => {
  const { t } = useI18n();
  const { userInfoLoaded } = useUserInfoLoaded();
  const addSearchParams = useAddSearchParams();
  const logAmplitude = useLogAmplitude();

  if (!userInfoLoaded) {
    return null;
  }

  const onClick = () => {
    addSearchParams({ playMode: 'real' });
    logAmplitude({
      actionName: LOG_ACTIONS.LOGIN_OPEN,
      attributes: {
        entry_point: 'header'
      }
    });
  };

  return (
    <Button
      size="s"
      onClick={onClick}
      actionType={actionType}
      className={className}
      data-role="header-login-button"
      intent={intent}
    >
      {t('login.header')}
    </Button>
  );
};

export default LoginButton;
