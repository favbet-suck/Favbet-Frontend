import { AText, Box } from '@alf/uikit';
import { useGetNavItemAction } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { TopMenuItemType } from '../types';

import styles from './index.module.css';

export const TopMenuItem = ({ action, image, title }: TopMenuItemType) => {
  const { push } = useHistory();
  const { t } = useI18n();
  const isActionLink = action.startsWith('action:');
  const { link: itemLink, handleClick } = useGetNavItemAction({
    isActionLink,
    link: action
  });

  const onClick = () => {
    if (handleClick) {
      handleClick();
    }
    return push(itemLink);
  };

  return (
    <Box
      gap="s"
      align="center"
      justify="center"
      className={styles.itemContainer}
      onClick={onClick}
      direction="column"
    >
      <img src={image} className={styles.itemImg} alt="" />
      <Box direction="row" justify="center" align="center">
        <AText color="header_txt_1" breed="BU" size="xs">
          {t(title)}
        </AText>
      </Box>
    </Box>
  );
};
