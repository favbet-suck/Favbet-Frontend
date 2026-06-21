import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useConfig } from '@namespace/cms';
import { useGetThemeConfig } from '@namespace/themes';
import SettingsComponentsList from '../../common/SettingsComponentsList';

import styles from './index.module.css';

const Settings = ({ id }: { id: string }) => {
  const { config = {} } = useConfig(id);
  const partnerConfig = useGetThemeConfig('Settings');

  return (
    <Box
      data-role="settings-wrapper"
      className={clsx(styles.wrapper, partnerConfig.wrapperClassName)}
    >
      <SettingsComponentsList config={config} languageSelectSize="s" />
    </Box>
  );
};

export default Settings;
