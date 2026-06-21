import { ReactElement, useCallback } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { userActions, useUserSettings } from '@namespace/user/src/store';
import { LINE_VIEW_TYPES } from '../../constants';

import styles from './index.module.css';

const { CHANGE_LINE_VIEW } = userActions;

type LineViewProps = {
  iconOptions?: Record<string, unknown>;
};

export const LineView = ({ iconOptions = {} }: LineViewProps): ReactElement => {
  const { lineViewType } = useUserSettings(['lineViewType']);
  const { t } = useI18n();
  const lineView = [
    {
      name: t('web.settings.lineview.table'),
      icon: 'icons/general/state/line-tables',
      value: LINE_VIEW_TYPES.TABLE
    },
    {
      name: t('web.settings.lineview.button'),
      icon: 'icons/general/state/line-buttons',
      value: LINE_VIEW_TYPES.BUTTON
    }
  ];
  const handleChangeLineView = useCallback((value: string) => {
    CHANGE_LINE_VIEW(value);
  }, []);

  return (
    <Box direction="row" className={styles.lineViewWrapper}>
      {lineView.map(({ name, icon, value }) => {
        const isActive = lineViewType === value;
        const color = isActive ? 'sub_menu_active' : 'sub_menu_default';
        return (
          <Box
            key={value}
            className={clsx([
              styles.cursor,
              styles.margin,
              {
                [styles.isNotActive]: !isActive,
                [styles.active]: isActive
              }
            ])}
            onClick={() => handleChangeLineView(value)}
            data-role={`line-view-${name.toLowerCase()}`}
          >
            <Box right="xs" align="center" justify="center">
              <Icon name={icon} color={color} {...iconOptions} />
            </Box>
            <AText
              breed="R"
              size="s"
              color={color}
              className={styles.iconsName}
            >
              {name}
            </AText>
          </Box>
        );
      })}
    </Box>
  );
};
