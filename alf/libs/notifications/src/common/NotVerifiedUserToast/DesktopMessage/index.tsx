import { Box } from '@alf/uikit';
import { LocalizedLink } from '@namespace/i18n';

import styles from './index.module.css';

type DesktopMessageProps = {
  link: string;
  actionText: string;
  primaryText: string;
  onClose?: () => void;
};

export const DesktopMessage = ({
  link,
  actionText,
  primaryText,
  onClose = () => {}
}: DesktopMessageProps) => {
  return (
    <Box direction="column" align="center" justify="center">
      <span>
        {primaryText}

        <LocalizedLink onClick={onClose} className={styles.link} to={link}>
          {actionText}
        </LocalizedLink>
      </span>
    </Box>
  );
};
