import { useContext, useMemo } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import { IGameTagConfig } from '@namespace/games/src/types';
import { DEFAULT_V2_GAME_TAGS } from '../../constants';

type SiteSettings = {
  gameTags?: IGameTagConfig[];
};

export const useGetGameTagsConfig = () => {
  const [settings]: [SiteSettings] = useContext(SiteSettingsContext);
  const { gameTags = [] } = settings;

  return useMemo(
    () =>
      [...DEFAULT_V2_GAME_TAGS, ...gameTags].reduce(
        (acc, i) => ({ ...acc, [i.tagId]: i }),
        {}
      ),
    [gameTags]
  );
};
