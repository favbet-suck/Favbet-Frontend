import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import {
  MODAL_QUERY_PARAMETER_NAME,
  useURLParamsPrefix
} from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory, useURLParams } from '@namespace/router';

import styles from './index.module.css';

export const CancelButton = ({ onCancel }) => {
  const { t } = useI18n();
  const { pathname } = useLocation();
  const { login: loginModal } = useGeneralRoutes();
  const { replace } = useHistory();
  const { playMode } = useURLParams();
  const paramsPrefix = useURLParamsPrefix();

  const handleClick = () => {
    onCancel();

    if (!playMode) {
      replace(loginModal);
      return;
    }

    const hashParams = new URLSearchParams({
      redirectUrl: `${pathname}?playMode=${playMode}`,
      [MODAL_QUERY_PARAMETER_NAME]: loginModal
    });

    const returnToLoginWithPlayMode = `${pathname}${paramsPrefix}${hashParams.toString()}`;

    replace(returnToLoginWithPlayMode);
  };

  return (
    <Box
      align="center"
      justify="center"
      onClick={handleClick}
      className={styles.wrapper}
    >
      <Icon name="icons/general/nav/left" size="s" />
      <AText size="l" breed="R" color="txt_color_1">
        {t('passwordRecovery.cancelButton')}
      </AText>
    </Box>
  );
};
