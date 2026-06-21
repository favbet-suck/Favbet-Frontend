import { matchPath } from 'react-router';
import { AText, Box } from '@alf/uikit';
import { useGetNavItemAction } from '@namespace/common';
import { useI18n, useLocation } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { TournamentsLiveTag } from '../../../common/TournamentsLiveTag';
import { TOURNAMENTS_LIVE_TAG_ID } from '../../../constants';
import { MobilePopupMenuItem } from '../types';

import styles from './index.module.css';

export const MobileMenuItem = ({
  action,
  image,
  imageActive,
  title,
  highlightOnPages,
  tagId
}: MobilePopupMenuItem) => {
  const { push } = useHistory();
  const { pathname } = useLocation();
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

  const isActiveItem = highlightOnPages.some((path) =>
    matchPath({ path, end: true }, pathname)
  );

  return (
    <Box
      data-role="mobile-popup-menu-item"
      data-action={action} // this is need for useLeaveDepositConfirm
      gap="s"
      align="center"
      className={`${styles.itemContainer}`}
      onClick={onClick}
    >
      <img
        src={isActiveItem ? imageActive : image}
        className={styles.itemImg}
        alt=""
      />
      <Box direction="row" justify="center" align="center">
        <AText
          color={isActiveItem ? 'header_active_txt' : 'header_txt_2'}
          breed="BU"
          size="xs"
        >
          {t(title)}
        </AText>
      </Box>
      {tagId === TOURNAMENTS_LIVE_TAG_ID && (
        <TournamentsLiveTag title={`content.navmenu.${tagId}`} />
      )}
    </Box>
  );
};
