import { noop } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { SETTINGS_ACTION_TYPES } from '@namespace/payments-sw';

import styles from '../../index.module.css';

const actionOptions = [
  {
    title: 'web.pankeeper.edit.card',
    icon: 'icons/general/action/edit',
    actionType: SETTINGS_ACTION_TYPES.EDIT
  },
  {
    title: 'web.pankeeper.delete.card',
    icon: 'icons/general/action/delete',
    actionType: SETTINGS_ACTION_TYPES.DELETE
  }
];

const MoreOptions = ({ otherModalsTypes }) => {
  const { t } = useI18n();

  return (
    <Box direction="column" className={styles.moreOptionsWrapper}>
      {actionOptions.map(({ title, icon, actionType }) => {
        const cb =
          otherModalsTypes.find((item) => item.actionType === actionType)?.cb ||
          noop;
        return (
          <Box key={title} onClick={cb} className={styles.moreOptionsItem}>
            <Icon name={icon} size="s" color="accent_color_1" />
            <AText breed="R" size="l" color="input_dropdown_txt_1">
              {t(title)}
            </AText>
          </Box>
        );
      })}
      <Box className={styles.moreOptionsItem} />
    </Box>
  );
};

export default MoreOptions;
