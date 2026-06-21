import { useCallback } from 'react';
import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { PINNED_TYPE } from '../../constants';
import { sportsbookActions } from '../../store';

import styles from './index.module.css';

const {
  SAVE_FAVORITE_SPORT,
  SAVE_FAVORITE_CATEGORY,
  REMOVE_FAVORITE_SPORT,
  REMOVE_FAVORITE_CATEGORY,
  FETCH_FAVORITES
} = sportsbookActions;

export const PinnedIcon = ({
  isPinned = false,
  sportId,
  categoryId,
  size = 's',
  type = 'sport',
  color = 'sm_txt_color_1'
}) => {
  const isLoggedIn = useIsLoggedIn();

  const save = useCallback(() => {
    const saveActionType = () => {
      switch (type) {
        case PINNED_TYPE.SPORT: {
          return SAVE_FAVORITE_SPORT({ sportId }).then(({ status }) => {
            if (status === 'success') {
              FETCH_FAVORITES();
            }
          });
        }
        case PINNED_TYPE.CATEGORY: {
          return SAVE_FAVORITE_CATEGORY({ categoryId }).then(({ status }) => {
            if (status === 'success') {
              FETCH_FAVORITES();
            }
          });
        }
        default:
          return null;
      }
    };
    return saveActionType();
  }, [type, sportId, categoryId]);

  const remove = useCallback(() => {
    const removeActionType = () => {
      switch (type) {
        case PINNED_TYPE.SPORT: {
          return REMOVE_FAVORITE_SPORT({ sportId }).then(({ status }) => {
            if (status === 'success') {
              FETCH_FAVORITES();
            }
          });
        }
        case PINNED_TYPE.CATEGORY: {
          return REMOVE_FAVORITE_CATEGORY({ categoryId }).then(({ status }) => {
            if (status === 'success') {
              FETCH_FAVORITES();
            }
          });
        }
        default:
          return null;
      }
    };
    return removeActionType();
  }, [type, sportId, categoryId]);

  const handleClick = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      return isPinned ? remove() : save();
    },
    [save, remove, isPinned]
  );

  return (
    isLoggedIn && (
      <Box
        data-role="sports-icon-pinnedIcon"
        className={styles.pinIconWrapper}
        onClick={handleClick}
      >
        <Icon
          name={`icons/general/state/pushpin-${isPinned ? 'on' : 'off'}`}
          size={size}
          color={isPinned ? 'state_favorite' : color}
        />
      </Box>
    )
  );
};
