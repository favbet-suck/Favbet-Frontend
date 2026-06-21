import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const PROFILE_INFO_MESSAGE_MAP = {
  info: { icon: 'icons/general/state/info', color: 'state_info' },
  warning: { icon: 'icons/general/state/in-process', color: 'state_warning' }
};

export const ProfileInfoMessage = ({
  label,
  type = 'info',
  classNames = {}
}) => {
  const { t } = useI18n();

  const { wrapperClassName = '' } = classNames;

  const { icon, color } = PROFILE_INFO_MESSAGE_MAP[type];

  return (
    <Box
      gap="s"
      align="center"
      className={clsx(styles.wrapper, wrapperClassName)}
    >
      <Icon name={icon} size="xl" color={color} />
      <Box direction="column" gap="xxs">
        <AText size="m" breed="B" color="po_txt_color_1">
          {t(label)}
        </AText>
      </Box>
    </Box>
  );
};
