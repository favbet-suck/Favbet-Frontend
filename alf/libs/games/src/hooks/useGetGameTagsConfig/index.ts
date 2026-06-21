import { useContext, useMemo } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import { DEFAULT_GAME_TAGS } from '../../constants';
import { IGameTagConfig } from '../../types';

type SiteSettings = {
  gameTags?: IGameTagConfig[];
};

export const useGetGameTagsConfig = () => {
  const [settings]: [SiteSettings] = useContext(SiteSettingsContext);
  const { gameTags = [] } = settings;

  return useMemo(
    () =>
      [...DEFAULT_GAME_TAGS, ...gameTags].reduce(
        (acc, i) => ({ ...acc, [i.tagId]: i }),
        {}
      ),
    [gameTags]
  );
};
