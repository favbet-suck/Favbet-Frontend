import { memo, useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { scrollTo } from '@namespace/helpers';
import { LocalizedNavLink } from '@namespace/i18n';
import { Icon, SportIcon } from '@namespace/icons2';
import { SPORT_IDS } from '../../constants';
import { PinnedIcon } from '../PinnedIcon';

import styles from './index.module.css';

// it's an actual category displayed as sport
export const CyberSportSportItem = memo((props) => {
  const {
    sport = {},
    toggleMenu,
    isActive = false,
    isExpanded = false,
    withCounter,
    withExpandIcon,
    showPinIcon,
    basePath
  } = props;
  const { isPinned = false, sportId, sportSlug, sportName, eventCount } = sport;
  const { cyberSport: cyberSportAllLink } = useGeneralRoutes();
  const logAmplitude = useLogAmplitude();
  const path =
    sportId !== SPORT_IDS.CYBERSPORT
      ? `${basePath}/${sportSlug}`
      : `${cyberSportAllLink}/`;

  const handleClick = useCallback(() => {
    toggleMenu();
    if (!isActive) {
      logAmplitude({
        actionName: LOG_ACTIONS.SPORTS_BOOK_CYBERSPORT_OPEN,
        attributes: {
          cybersport_name: sportName,
          cybersport_id: sportId,
          entry_point: 'cybersports_list'
        }
      });
      scrollTo();
    }
  }, [isActive, toggleMenu]);

  return (
    <LocalizedNavLink
      to={path}
      className={`${styles.item} ${isExpanded ? styles.expanded : ''}`}
      activeClassName={styles.active}
      isActive={() => isActive}
      onClick={handleClick}
      data-role={`sport-id-${sportId}`}
    >
      <div className={styles.iconWrap}>
        <SportIcon sportId={sportId} size="s" />
      </div>
      <Box flexGrow={1} className={styles.nameWrap}>
        <AText breed="BU" size="m" overflow="ellipsis">
          {sportName}
        </AText>
      </Box>
      {showPinIcon && (
        <PinnedIcon isPinned={isPinned} categoryId={sportId} type="category" />
      )}
      {withExpandIcon && (
        <Icon
          name={`icons/general/nav/${isExpanded ? 'collapse' : 'expand'}`}
          color="sm_txt_color_2"
          size="s"
          className={styles.expandIcon}
        />
      )}
      {withCounter && (
        <Box
          align="center"
          justify="center"
          flexShrink={0}
          className={styles.count}
        >
          <AText breed="R" size="xs" color="sm_txt_color_1">
            {eventCount}
          </AText>
        </Box>
      )}
    </LocalizedNavLink>
  );
});
