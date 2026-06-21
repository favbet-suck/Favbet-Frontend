import { AText, Box } from '@alf/uikit';
import { useGetNavItemAction } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { SecondMenuItemType } from '../../types';

import styles from './index.module.css';

export const SecondMenuItem = ({
  action,
  image,
  title
}: SecondMenuItemType) => {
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
      <Box direction="column" align="center" justify="center" gap="s">
        <img src={image} className={styles.itemImg} alt="" />
        <AText
          className={styles.title}
          color="header_txt_2"
          breed="BU"
          size="s"
        >
          {t(title)}
        </AText>
      </Box>
    </Box>
  );
};
