import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

export const CancelButton = ({ onCancel }) => {
  const { t } = useI18n();
  const { login } = useGeneralRoutes();
  const { push } = useHistory();
  const handleClick = () => {
    onCancel();
    push(login);
  };
  return (
    <Box
      align="center"
      justify="center"
      onClick={handleClick}
      className={styles.wrapper}
    >
      <AText size="m" breed="B" color="txt_color_1" transform="uppercase">
        {t('passwordRecovery.cancelButton')}
      </AText>
    </Box>
  );
};
