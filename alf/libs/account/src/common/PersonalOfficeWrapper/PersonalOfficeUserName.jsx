import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const PersonalOfficeUserName = ({
  firstName,
  lastName,
  middleName,
  userNameClassName,
  userNameTextColor = 'po_txt_color_1',
  userNameIconColor = 'po_txt_color_1'
}) => {
  return (
    <Box
      data-role="profile-data-username"
      align="center"
      className={`${styles.userName} ${userNameClassName}`}
    >
      <Icon
        size="s"
        name="icons/user_menu/profile_desktop"
        color={userNameIconColor}
        className={styles.userIcon}
      />
      <AText breed="B" size="m" color={userNameTextColor}>
        {`${firstName} ${middleName || ''} ${lastName}`}
      </AText>
    </Box>
  );
};

export default PersonalOfficeUserName;
