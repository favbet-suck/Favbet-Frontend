import { ComponentType, ReactElement, useContext } from 'react';
import PropTypes from 'prop-types';
import { Box, Button } from '@alf/uikit';
import {
  COMPONENTS_TYPES,
  PageComponentsContext,
  useGeneralRoutes
} from '@namespace/cms';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

type HeaderCloseProps = {
  onClose: () => void;
  isModalOpened: boolean;
};

export const HeaderClose = ({
  onClose,
  isModalOpened
}: HeaderCloseProps): ReactElement => {
  const { push } = useHistory();

  const { home } = useGeneralRoutes();

  const { [COMPONENTS_TYPES.LOGO]: Logo } = useContext<
    Record<string, ComponentType>
  >(PageComponentsContext);

  const onCloseClickHandler = () => {
    if (isModalOpened) {
      onClose();
    } else {
      push(home);
    }
  };

  return (
    <Box align="center" justify="between" className={styles.wrapperHeader}>
      <Logo />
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

HeaderClose.propTypes = {
  onClose: PropTypes.func.isRequired,
  isModalOpened: PropTypes.bool.isRequired
};
