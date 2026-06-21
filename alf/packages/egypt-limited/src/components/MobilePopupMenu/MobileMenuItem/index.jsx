import { useCallback } from 'react';
import { matchPath } from 'react-router';
import { AText, Box } from '@alf/uikit';
import { useI18n, useLocation } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { TOURNAMENTS_LIVE_TAG_ID } from '../../../constants';
import { TournamentsLiveTag } from '../../common/TournamentsLiveTag';

import styles from './index.module.css';

export const MobileMenuItem = ({
  action,
  image,
  imageActive,
  title,
  highlightOnPages,
  tagId
}) => {
  const { push } = useHistory();
  const { pathname } = useLocation();
  const { t } = useI18n();

  const handleClick = useCallback(() => {
    return push(action);
  }, [push, action]);

  const isActiveItem = highlightOnPages.some((path) =>
    matchPath({ path, end: true }, pathname)
  );

  return (
    <Box
      gap="s"
      align="center"
      className={`${styles.itemContainer}`}
      onClick={handleClick}
    >
      <img
        src={isActiveItem ? imageActive : image}
        className={styles.itemImg}
        alt=""
      />
      <Box direction="row" justify="center" align="center">
        <AText
          color={isActiveItem ? 'header_accent_color_1' : 'header_txt_2'}
          breed="R"
          size="s"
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
