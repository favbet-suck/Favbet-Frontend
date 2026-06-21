import { useContext } from 'react';
import { Box, Button } from '@alf/uikit';
import { SiteSettingsContext, useGeneralRoutes } from '@namespace/cms';
import { MODAL_QUERY_PARAMETER_NAME } from '@namespace/helpers';
import { Icon } from '@namespace/icons2';
import {
  useAuthorizationModal,
  useIsAuthInModalOpened
} from '@namespace/page-in-modal';
import { useHistory, useURLParams } from '@namespace/router';

import styles from './index.module.css';

export const HeaderClose = ({ customCloseModal }) => {
  const { push } = useHistory();
  const { home, forgotPassword } = useGeneralRoutes();
  const params = useURLParams();

  const [settings] = useContext(SiteSettingsContext);

  const { siteLogo = '' } = settings?.siteConfig;

  const isAuthInModalOpened = useIsAuthInModalOpened();

  const { close: closeModal } = useAuthorizationModal();

  const onCloseClickHandler = () => {
    if (
      isAuthInModalOpened ||
      params[MODAL_QUERY_PARAMETER_NAME] === forgotPassword
    ) {
      customCloseModal ? customCloseModal() : closeModal();
    } else {
      push(home);
    }
  };

  return (
    <Box align="center" justify="between" className={styles.wrapperHeader}>
      <Box flexShrink={0}>
        <img src={siteLogo} className={styles.clapsLogo} alt="claps logo" />
      </Box>
      <Button
        onClick={onCloseClickHandler}
        className={styles.buttonClose}
        actionType="color2"
        iconOnly={true}
        iconLeft={
          <Icon
            name="icons/general/action/close"
            size="s"
            color="btn_primary_txt_color_2"
          />
        }
      />
    </Box>
  );
};
