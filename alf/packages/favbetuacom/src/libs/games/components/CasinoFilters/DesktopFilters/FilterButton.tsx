import { FC } from 'react';
import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { useColorScheme } from '@namespace/themes';

import styles from './index.module.css';

interface IFilterButtonProps {
  onClick: () => void;
  isDesktop?: boolean;
  buttonTitle: string;
  'data-role': string;
  buttonIconName: string;
  useAnimation?: boolean;
}

export const FilterButton: FC<IFilterButtonProps> = ({
  onClick,
  isDesktop,
  buttonTitle,
  'data-role': dataRole,
  buttonIconName,
  useAnimation
}) => {
  const { isDarkModeEnabled } = useColorScheme();

  if (isDesktop) {
    return (
      <Box data-role={dataRole} className={styles.desktopButtonWrapper}>
        <Button
          className={clsx([
            styles.desktopButton,
            useAnimation && styles.desktopButtonBorderAnimated,
            useAnimation &&
              isDarkModeEnabled &&
              styles.desktopButtonBorderAnimatedDark
          ])}
          onClick={onClick}
          intent="quaternary"
          iconLeft={
            <Icon
              className={styles.desktopIcon}
              size="m"
              name={buttonIconName}
            />
          }
          customIconSize="m"
        >
          {buttonTitle}
        </Button>
      </Box>
    );
  }

  return (
    <Box data-role={dataRole} className={styles.mobileButtonWrapper}>
      <Button
        onClick={onClick}
        className={styles.mobileButton}
        intent="quaternary"
        iconOnly={true}
        size="s"
        iconLeft={<Icon size="s" name={buttonIconName} />}
      />
    </Box>
  );
};
