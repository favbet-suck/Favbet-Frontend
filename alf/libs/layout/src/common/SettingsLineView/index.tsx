import { ReactElement, useCallback } from 'react';
import clsx from 'clsx';
import { Box, Button, ButtonSize } from '@alf/uikit';
import { LINE_VIEW_TYPES } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { userActions, useUserSettings } from '@namespace/user/src/store';

import styles from './index.module.css';

const { CHANGE_LINE_VIEW } = userActions;

export const SettingsLineView = ({
  buttonSize = 'm'
}: {
  buttonSize?: ButtonSize;
}): ReactElement => {
  const { lineViewType } = useUserSettings(['lineViewType']);
  const { t } = useI18n();
  const lineView = [
    {
      name: t('web.settings.lineView.button'),
      icon: 'icons/general/state/line-buttons',
      value: LINE_VIEW_TYPES.BUTTON
    },
    {
      name: t('web.settings.lineView.table'),
      icon: 'icons/general/state/line-tables',
      value: LINE_VIEW_TYPES.TABLE
    }
  ];

  const handleChangeLineView = useCallback((value: string) => {
    CHANGE_LINE_VIEW(value);
  }, []);

  return (
    <Box className={styles.wrapper} data-role="settings-line-view" gap="s">
      {lineView.map(({ name, icon, value }) => {
        const isActive = lineViewType === value;

        return (
          <Button
            key={value}
            size={buttonSize}
            actionType={`color${isActive ? '4' : '3'}`}
            intent={isActive ? 'primary' : 'secondary'}
            onClick={() => handleChangeLineView(value)}
            iconLeft={<Icon name={icon} />}
            data-role={`settings-line-view-${name.toLowerCase()}`}
            fullWidth={true}
            className={clsx(styles.button, isActive && styles.active)}
          >
            {name}
          </Button>
        );
      })}
    </Box>
  );
};
