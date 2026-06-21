import { ReactElement } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { type ItemIconClassNames } from '../../types';
import { IconFromCms } from '../IconFromCms';

import styles from './index.module.css';

export const ItemIcon = ({
  icon,
  label,
  isIconActive,
  isMenuCollapsed,
  classNames
}: {
  icon?: string | ReactElement;
  label?: string;
  isIconActive?: boolean;
  isMenuCollapsed?: boolean;
  classNames?: ItemIconClassNames;
}) => {
  if (!icon) {
    return null;
  }

  if (typeof icon !== 'string') {
    return (
      <Box
        className={clsx(
          styles.wrapper,
          isIconActive && styles.active,
          isMenuCollapsed && styles.collapsed,
          classNames?.wrapper
        )}
      >
        {icon}
      </Box>
    );
  }

  return (
    <Box
      className={clsx(
        styles.wrapper,
        isIconActive && styles.active,
        isMenuCollapsed && styles.collapsed,
        classNames?.wrapper
      )}
    >
      {icon.startsWith('/minio') ? (
        <IconFromCms icon={icon} alt={label || 'navigation menu icon'} />
      ) : (
        <Icon name={icon} size="s" />
      )}
    </Box>
  );
};
