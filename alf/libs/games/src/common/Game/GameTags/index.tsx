import React, { Fragment } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { DEFAULT_GAMES_TAG_BACKGROUND } from '../../../constants';
import { IGameTagsProps } from './types';

import styles from './index.module.css';

const GameTags: React.FC<IGameTagsProps> = ({
  tags,
  className = '',
  classNames = {},
  gameTags = {}
}) => {
  const { t } = useI18n();
  const {
    tagsWrapperClassName = '',
    tagsContainerClassName = '',
    tagIconWrapperClassName = '',
    tagIconClassName = ''
  } = classNames;
  if (tags.length) {
    return (
      <div
        className={clsx([styles.tags, className, tagsWrapperClassName])}
        data-role="game-tags-wrapper"
      >
        {tags.map((tag) => {
          const { tagBackground, tagIcon } = gameTags[tag] || {};

          return (
            <Fragment key={tag}>
              {tagIcon && (
                <Box
                  className={clsx(styles.iconWrapper, tagIconWrapperClassName)}
                  justify="center"
                  data-role="game-tag-icon-wrapper"
                >
                  <img
                    src={tagIcon}
                    width="26px"
                    height="32px"
                    className={tagIconClassName}
                    alt=""
                    data-role="game-tag-icon"
                  />
                </Box>
              )}
              {!tagIcon && (
                <div
                  className={clsx([styles.tag, tagsContainerClassName])}
                  style={{
                    background: tagBackground || DEFAULT_GAMES_TAG_BACKGROUND
                  }}
                  data-role="game-tag-text"
                >
                  {t(`web.games.tag.${tag}`)}
                </div>
              )}
            </Fragment>
          );
        })}
      </div>
    );
  }
  return null;
};

export default GameTags;
