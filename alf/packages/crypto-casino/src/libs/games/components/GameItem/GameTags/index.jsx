import { Fragment, useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import {
  DEFAULT_GAMES_TAG_BACKGROUND,
  GAMES_TAGS_PRIORITIES
} from '../../../constants';

import styles from './index.module.css';

// we need to display only one right - sided tag (badge) so it takes the first one from the tags array
const getFirstBadge = (tags, gameTags) => {
  const tagObj = tags.find((tag) => gameTags[tag]?.tagIcon);
  return tagObj ? gameTags[tagObj] : null;
};

export const GameTags = ({ game = {}, className = '', gameTags = {} }) => {
  const { t } = useI18n();
  const { casinoGamesTagsAmount } = useOtherSettings();
  const { tags = [] } = game ?? {};

  // Prepare sorted tags array by priority
  const preparedGameTags = useMemo(() => {
    const sorted = [...tags].sort((a, b) => {
      const aIndex = GAMES_TAGS_PRIORITIES.indexOf(a);
      const bIndex = GAMES_TAGS_PRIORITIES.indexOf(b);

      if (aIndex !== -1 && bIndex !== -1) {
        return aIndex - bIndex;
      }
      if (aIndex !== -1) {
        return -1;
      }
      if (bIndex !== -1) {
        return 1;
      }
      return 0;
    });
    return sorted.slice(0, casinoGamesTagsAmount ?? 2);
  }, [tags, casinoGamesTagsAmount]);

  const badge = getFirstBadge(preparedGameTags, gameTags);

  if (preparedGameTags.length) {
    return (
      <Box className={`${styles.tags} ${className}`}>
        <Box className={styles.tagsContainer}>
          {preparedGameTags.map((tag) => {
            const { tagBackground, tagIcon } = gameTags[tag] || {};

            // if the tag background is white form cms, we need to use the alternative dark color
            const alternativeColor = tagBackground === '#FFFFFF';

            return (
              <Fragment key={tag}>
                {!tagIcon && (
                  <Box
                    align="center"
                    justify="center"
                    padding="xxs xs"
                    className={styles.tag}
                    style={{
                      background: tagBackground || DEFAULT_GAMES_TAG_BACKGROUND
                    }}
                  >
                    <AText
                      size="xs"
                      color={alternativeColor ? 'tag_new' : 'tag_txt_3'}
                      className={styles.tagText}
                    >
                      {t(`web.games.tag.${tag}`)}
                    </AText>
                  </Box>
                )}
              </Fragment>
            );
          })}
        </Box>
        {badge && badge.tagIcon ? (
          <Box
            className={styles.badge}
            style={{
              background: badge.tagBackground || 'transparent'
            }}
          >
            <img src={badge.tagIcon} width="24px" height="24px" alt="" />
          </Box>
        ) : null}
      </Box>
    );
  }
  return null;
};
