import { useContext, useMemo } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import { DEFAULT_V2_GAME_TAGS } from '../../constants';

export const useGetGameTagsConfig = () => {
  const [settings] = useContext(SiteSettingsContext);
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
