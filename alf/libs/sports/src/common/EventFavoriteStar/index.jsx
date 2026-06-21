import { memo, useCallback } from 'react';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import { pathOr } from 'ramda';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { useEventLink } from '../../hooks/useEventLink';
import {
  sportsbookActions,
  useEventFields,
  useSportsbookStore
} from '../../store';

import styles from './index.module.css';

const { SAVE_FAVORITE_EVENT, REMOVE_FAVORITE_EVENT, FETCH_FAVORITES } =
  sportsbookActions;

const EventFavoriteStar = ({
  eventId,
  size = 's',
  className = '',
  isClickable = true,
  isHideUnselected = false,
  color = 'line_color_6',
  activeColor = 'state_favorite',
  amplitudeEntryPoint,
  abortAndRedirect = false
}) => {
  const history = useHistory();

  const favoriteEvents = useSportsbookStore(
    pathOr([], ['favorites', 'events'])
  );

  const { serviceId, isCachedEvent, sportId, sportName, eventName } =
    useEventFields({
      eventId,
      fields: [
        'serviceId',
        'isCachedEvent',
        'sportId',
        'sportName',
        'eventName'
      ]
    });
  const { cyberSport } = useGeneralRoutes();
  const logAmplitude = useLogAmplitude();
  const isLoggedIn = useIsLoggedIn();

  const eventLink = useEventLink({ eventId });

  const save = useCallback(() => {
    SAVE_FAVORITE_EVENT({ eventId, serviceId }).then(({ status }) => {
      if (status === 'success') {
        FETCH_FAVORITES();
      }
    });
  }, [eventId, serviceId]);

  const remove = useCallback(() => {
    REMOVE_FAVORITE_EVENT({ eventId, serviceId }).then(({ status }) => {
      if (status === 'success') {
        FETCH_FAVORITES();
      }
    });
  }, [eventId, serviceId]);

  const isFavorite = favoriteEvents.includes(eventId);

  const handleClick = useCallback(
    (e) => {
      if (!isFavorite) {
        logAmplitude({
          actionName: LOG_ACTIONS.SPORTS_BOOK_FAVOURITE_ADD,
          attributes: {
            entry_point: amplitudeEntryPoint,
            event_id: eventId,
            event_name: eventName,
            sport_id: sportId,
            sport_name: sportName
          },
          isMatchPath: true,
          additionalRoutes: { cybersport: cyberSport }
        });
      }

      if (abortAndRedirect) {
        return history.push(eventLink);
      }

      e.stopPropagation();
      e.preventDefault();

      return isFavorite ? remove() : save();
    },
    [save, remove, isFavorite, abortAndRedirect, eventLink]
  );

  if (isHideUnselected && !isFavorite) {
    return null;
  }

  return (
    isLoggedIn &&
    !isCachedEvent && (
      <Box
        data-role="event-favorite-star"
        className={clsx(className, styles.wrapper)}
        align="center"
        onClick={isClickable ? handleClick : null}
      >
        <Icon
          data-role="event-favorite-star-icon"
          size={size}
          name={`icons/general/state/favorite-${isFavorite ? 'on' : 'off'}`}
          color={isFavorite ? activeColor : color}
        />
      </Box>
    )
  );
};

EventFavoriteStar.propTypes = {
  eventId: PropTypes.number.isRequired,
  className: PropTypes.string,
  size: PropTypes.string
};

export default memo(EventFavoriteStar);
