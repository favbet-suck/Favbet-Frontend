import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LOCAL_STORAGE_KEYS } from '@namespace/helpers/src/constants';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

// Why we use 2 components?? libs/common/src/common/LineView/index.js
// TODO: Check if we use it if not delete
const LineView = ({ settingSwitcher, settingsList, iconOptions = {} }) => {
  const { t } = useI18n();
  const lineView = [
    {
      name: t('web.settings.lineview.table'),
      icon: 'icons/general/state/line-tables',
      value: 'table'
    },
    {
      name: t('web.settings.lineview.button'),
      icon: 'icons/general/state/line-buttons',
      value: 'button'
    }
  ];

  return (
    <Box direction="row">
      {lineView.map(({ name, icon, value }) => (
        <Box
          right="m"
          key={value}
          className={clsx([
            settingsList.lineView === value ? '' : styles.isNotActive,
            styles.cursor
          ])}
          onClick={() => settingSwitcher(LOCAL_STORAGE_KEYS.LINE_VIEW, value)}
        >
          <Box right="xs">
            <Icon name={icon} color="txt_color_2" {...iconOptions} />
          </Box>
          <AText
            breed="R"
            size="s"
            color="txt_color_2"
            className={styles.iconsName}
          >
            {name}
          </AText>
        </Box>
      ))}
    </Box>
  );
};

export default LineView;
