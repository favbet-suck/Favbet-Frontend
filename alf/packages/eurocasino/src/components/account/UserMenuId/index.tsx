import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { TextCopy } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

export const UserMenuId = ({ fontSize = 'l', color = 'po_txt_color_1' }) => {
  const { t } = useI18n();
  const { id, isVipUser } = useUserStore(['id', 'isVipUser']);
  const { showHeaderID = true } = useOtherSettings();

  return (
    <Box className={clsx([styles.wrapper, isVipUser && styles.wrapperVip])}>
      {isVipUser && (
        <Box align="center" margin="0 s 0 0">
          <Icon
            data-role="profile-menu-header-vip"
            className={styles.icon}
            size="s"
            name="icons/general/item/vip"
            color="accent_color_1"
          />
          <AText
            data-role="profile-menu-header-vip"
            breed="R"
            size="l"
            color="accent_color_1"
          >
            {`${t('web.usermenu.vip.logo.text')}`}
          </AText>
        </Box>
      )}
      <Box>
        {showHeaderID && (
          <TextCopy
            breed="R"
            size={fontSize}
            gap="xs"
            color={color}
            textDisplay={`${t('web.personalaccountmenu.userid')} ${id}`}
            textCopy={id}
            textNotify="ID"
            dataRoles={{
              dataRoleText: 'profile-menu-header-copy-id-text',
              dataRoleIcon: 'profile-menu-header-copy-id-icon'
            }}
          />
        )}
      </Box>
    </Box>
  );
};
