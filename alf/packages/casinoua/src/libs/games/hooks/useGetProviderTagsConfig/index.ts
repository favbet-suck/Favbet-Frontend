import { useMemo } from 'react';
import { useSiteSettings } from '@namespace/cms';
import { IGameTagConfig } from '@namespace/games/src/types';
import { DEFAULT_PROVIDER_TAGS } from '../../constants';

export const useGetProviderTagsConfig = () => {
  const { gameTags = [] }: { gameTags?: IGameTagConfig[] } = useSiteSettings();

  const tagsConfig = useMemo(
    () =>
      [...DEFAULT_PROVIDER_TAGS, ...gameTags].reduce(
        (acc, i) => ({ ...acc, [i.tagId]: i }),
        {}
      ),
    [gameTags]
  );

  return tagsConfig;
};
