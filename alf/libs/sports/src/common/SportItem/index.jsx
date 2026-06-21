import { memo, useCallback } from 'react';
import { useLocation } from 'react-router';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { scrollTo } from '@namespace/helpers';
import { LocalizedNavLink } from '@namespace/i18n';
import { Icon, SportIcon } from '@namespace/icons2';
import { SPORT_IDS } from '../../constants';
import { PinnedIcon } from '../PinnedIcon';

import styles from './index.module.css';

export const SportItem = memo((props) => {
  const {
    sport = {},
    basePath,
    onToggle,
    isActive = false,
    isExpanded = false,
    withCounter,
    withExpandIcon,
    showPinIcon
  } = props;
  const { isPinned = false, sportId, sportSlug, sportName, eventCount } = sport;
  const { cyberSport: cyberSportAllLink } = useGeneralRoutes();
  const { search } = useLocation();
  const logAmplitude = useLogAmplitude();
  const sportPath = `${basePath}/${sportSlug}${isActive ? search : ''}`;
  const path =
    sportId !== SPORT_IDS.CYBERSPORT ? sportPath : `${cyberSportAllLink}/`;

  const handleClick = useCallback(
    (event) => {
      if (isActive) {
        event.preventDefault();
      }

      onToggle(sportId);

      if (!isActive) {
        scrollTo();

        logAmplitude({
          actionName: LOG_ACTIONS.SPORTS_BOOK_SPORT_OPEN,
          attributes: {
            sport_name: sportName,
            sport_id: sportId,
            entry_point: 'sports_list'
          },
          isMatchPath: true
        });
      }
    },
    [onToggle, isActive, logAmplitude, sportName, sportId]
  );

  return (
    <LocalizedNavLink
      to={path}
      className={clsx(styles.item, isExpanded && styles.expanded)}
      activeClassName={styles.active}
      isActive={() => isActive}
      onClick={handleClick}
      data-role={`sport-id-${sportId}`}
    >
      <div className={styles.iconWrap}>
        <SportIcon
          data-role={`sport-item-icon-${sportId}`}
          sportId={sportId}
          size="s"
        />
      </div>
      <Box flexGrow={1} className={styles.nameWrap} data-role="sport-name">
        <AText
          breed="B"
          size="m"
          overflow="ellipsis"
          className={styles.decorationText}
        >
          {sportName}
        </AText>
      </Box>
      {showPinIcon && (
        <PinnedIcon
          isPinned={isPinned}
          sportId={sportId}
          isActive={isActive}
          type="sport"
        />
      )}
      {withExpandIcon && (
        <Icon
          data-role={`sport-item-${isExpanded ? 'collapse' : 'expand'}-icon`}
          name={`icons/general/nav/${isExpanded ? 'collapse' : 'expand'}`}
          color="sm_txt_color_2"
          size="s"
          className={styles.expandIcon}
        />
      )}
      {withCounter && (
        <Box
          data-role="sport-item-events-counter"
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

SportItem.displayName = 'SportItem';
