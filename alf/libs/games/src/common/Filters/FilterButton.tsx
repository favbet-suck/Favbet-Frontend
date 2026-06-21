import { FC } from 'react';
import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { useColorScheme } from '@namespace/themes';
import { IFilterButtonProps } from './types';

import styles from './index.module.css';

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
              size="s"
              color="btn_quaternary_color_2"
              name={buttonIconName}
            />
          }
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
        iconLeft={<Icon size="s" color="txt_color_4" name={buttonIconName} />}
      />
    </Box>
  );
};
