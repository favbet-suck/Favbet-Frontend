import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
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
      <Icon
        name="icons/general/nav/left"
        size="s"
        className={styles.backIcon}
      />
      <AText size="l" breed="R" color="txt_color_1">
        {t('passwordRecovery.cancelButton')}
      </AText>
    </Box>
  );
};
