import { Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';

const CancelButton = ({
  wrapperClassName = '',
  className = '',
  onCancel = () => {},
  processing,
  cancelButtonSize = 's',
  cancelButtonActionType = 'color3',
  cancelButtonIntent = 'quaternary',
  fullWidth = false,
  label,
  redirectToRegister = false
}) => {
  const { t } = useI18n();
  const { login, register } = useGeneralRoutes();
  const { push } = useHistory();
  const handleClick = () => {
    onCancel();

    const redirectUrl = redirectToRegister ? register : login;
    push(redirectUrl);
  };
  return (
    <Box align="center" justify="center" className={wrapperClassName}>
      <Button
        className={className}
        intent={cancelButtonIntent}
        size={cancelButtonSize}
        actionType={cancelButtonActionType}
        onClick={handleClick}
        processing={processing}
        fullWidth={fullWidth}
      >
        {label || t('passwordRecovery.cancelButton')}
      </Button>
    </Box>
  );
};
export default CancelButton;
