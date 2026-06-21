import { matchPath } from 'react-router';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useGetNavItemAction } from '@namespace/common';
import { useI18n, useLocation } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { TOURNAMENTS_LIVE_TAG_ID } from '../../../constants';
import { TournamentsLiveTag } from '../../common/TournamentsLiveTag';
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
      gap="m"
      align="center"
      className={clsx(
        styles.itemContainer,
        isActiveItem && styles.activeItemContainer
      )}
      onClick={onClick}
    >
      <img
        src={isActiveItem ? imageActive : image}
        className={styles.itemImg}
        alt=""
      />
      <Box direction="row" justify="center" align="center">
        <AText
          breed="R"
          size="m"
          color={isActiveItem ? 'po_txt_color_4' : 'po_menutxt_color_4'}
          transform="uppercase"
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
