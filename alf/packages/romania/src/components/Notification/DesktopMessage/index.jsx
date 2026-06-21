import { Box, Button } from '@alf/uikit';
import { LocalizedLink } from '@namespace/i18n';

import styles from './index.module.css';

export const DesktopMessage = ({
  link,
  submitText,
  primaryText,
  actionText,
  onClose = () => {}
}) => {
  return (
    <Box direction="column" align="center" justify="center">
      <span>
        {primaryText}

        <Button
          component={LocalizedLink}
          onClick={onClose}
          size="s"
          intent="secondary"
          actionType="color4"
          className={styles.link}
          to={link}
        >
          {actionText || submitText}
        </Button>
      </span>
    </Box>
  );
};
