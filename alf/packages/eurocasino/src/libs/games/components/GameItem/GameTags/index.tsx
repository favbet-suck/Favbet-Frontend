import { Fragment } from 'react';
import { AText, Box } from '@alf/uikit';
import { GameTagsType, INormalizedGame } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { DEFAULT_GAMES_TAG_BACKGROUND } from '../../../constants';

import styles from './index.module.css';

type GameTagsProps = {
  game?: INormalizedGame;
  className?: string;
  gameTags?: GameTagsType;
};

export const GameTags: React.FC<GameTagsProps> = ({
  game = {},
  className = '',
  gameTags = {}
}) => {
  const { tags = [] } = game ?? {};

  const { t } = useI18n();

  if (tags.length) {
    return (
      <div className={`${styles.tags} ${className}`}>
        {tags.map((tag) => {
          const { tagBackground, tagIcon } = gameTags[tag] || {};

          return (
            <Fragment key={tag}>
              {tagIcon && (
                <Box className={styles.iconWrapper} justify="center">
                  <img src={tagIcon} width="26px" height="32px" alt="" />
                </Box>
              )}
              {!tagIcon && (
                <Box
                  align="center"
                  className={styles.tag}
                  style={{
                    background: tagBackground || DEFAULT_GAMES_TAG_BACKGROUND
                  }}
                >
                  <AText
                    breed="BU"
                    size="xs"
                    color={`tag_txt_${tag}`}
                    className={styles.tagText}
                  >
                    {t(`web.games.tag.${tag}`)}
                  </AText>
                </Box>
              )}
            </Fragment>
          );
        })}
      </div>
    );
  }
  return null;
};
