import { ReactElement } from 'react';

import styles from './index.module.css';

type ThemeItem = {
  name: string;
  icon?: string;
};

type ThemeIconProps = {
  themeName: string;
  availableThemes: ThemeItem[];
};

export const ThemeIcon = ({
  themeName,
  availableThemes
}: ThemeIconProps): ReactElement => {
  const icon =
    availableThemes.find(({ name }) => themeName === name)?.icon || '';
  return (
    <img
      src={icon}
      alt=""
      className={styles.themeIcon}
      width="19"
      height="12"
    />
  );
};
