import { useMemo } from 'react';
import { mergeCasinoCategoriesAndWidgets } from '@namespace/games';
import { IGamesCategoryPrepared, Widget } from '@namespace/games/src/types';
import {
  ICustomCategory,
  IPreparedProviderJackpot,
  ProviderJackpotContainer
} from '../../types';

export const useMergeCustomAndFeedCategories = (
  sections: (
    | IGamesCategoryPrepared
    | ICustomCategory
    | IPreparedProviderJackpot
    | ProviderJackpotContainer
  )[],
  widgets?: Widget[]
): (
  | IGamesCategoryPrepared
  | ICustomCategory
  | IPreparedProviderJackpot
  | ProviderJackpotContainer
  | Widget
)[] => {
  // @ts-expect-error todo: fix types
  return useMemo(
    // @ts-expect-error todo: fix types
    () => mergeCasinoCategoriesAndWidgets(sections, widgets),
    [sections, widgets]
  );
};
