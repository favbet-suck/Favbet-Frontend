import { useMemo } from 'react';
import { useSiteSettings } from '@namespace/cms';
import { DEFAULT_PROVIDER_TAGS } from '../../constants';
import { GameTagsType, IGameTagConfig } from '../../types';

export const useGetProviderTagsConfig = () => {
  const { gameTags = [] }: { gameTags?: IGameTagConfig[] } = useSiteSettings();

  const tagsConfig = useMemo(
    () =>
      [...DEFAULT_PROVIDER_TAGS, ...gameTags].reduce<GameTagsType>(
        (acc, i) => ({ ...acc, [i.tagId]: i }),
        {}
      ),
    [gameTags]
  );

  return tagsConfig;
};
