import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { TextCopy } from '@namespace/common';
import { useDocumentsStatus, useUserStore } from '@namespace/user/src/store';
import { UserMenuBalance } from '../../UserMenuBalance';

import styles from './index.module.css';

const Balance = ({ isDrawer = false }) => {
  const {
    id: userId,
    firstName,
    lastName
  } = useUserStore(['id', 'firstName', 'lastName']);

  const { verified = false, isDefaultRegisteredUser = true } =
    useDocumentsStatus();

  return (
    <Box direction="column" className={isDrawer && styles.container}>
      <Box
        direction="column"
        gap="xs"
        className={clsx(styles.wrapper, {
          [styles.wrapperDrawer]: isDrawer
        })}
      >
        {verified && !isDefaultRegisteredUser && (
          <AText breed="BU" size="m" color="po_txt_color_1">
            {`${firstName} ${lastName}`}
          </AText>
        )}
        <TextCopy
          gap="xs"
          breed="R"
          iconSize="s"
          size="s"
          iconLink="icons/general/action/copy"
          color="po_userId_color"
          iconColor="input_txt"
          textDisplay={`User ID: ${userId}`}
          textCopy={userId}
          textNotify="ID"
          dataRoles={{
            dataRoleText: 'copy-id-mobile',
            dataRoleIcon: 'copy-id-mobile-icon'
          }}
        />
      </Box>
      <UserMenuBalance isDrawer={isDrawer} />
    </Box>
  );
};

export default Balance;
