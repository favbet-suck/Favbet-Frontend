import { useMemo } from 'react';
import { chunk } from 'lodash-es';
import { pipe, transpose, unnest } from 'ramda';
import { useScreenSize } from '@namespace/device';
import { IGamesCategoryPrepared } from '@namespace/games/src/types';
import { LARGE_SCREEN_WIDTH, SECTION_TYPES } from '../../../../constants';
import {
  ICustomCategory,
  IPreparedProviderJackpot,
  ProviderJackpotContainer
} from '../../types';

export const useStructuredSections = (
  categories: (IGamesCategoryPrepared | ICustomCategory)[],
  jackpots: IPreparedProviderJackpot[]
  // inHouseJackpot
) => {
  const size = useScreenSize(true);
  // started use own const value, take a look at it
  const isLargeScreen = size >= LARGE_SCREEN_WIDTH;

  const jackpotsContainers = useMemo(
    () =>
      isLargeScreen
        ? chunk(jackpots, 2).map((jpPair, index) => ({
            id: index, // yes, this is used as key and is intentional
            // TODO: Where it used? create more uniq id
            type: SECTION_TYPES.CONTAINER,
            sections: jpPair,
            direction: 'row',
            gap: 's'
          }))
        : jackpots,
    [isLargeScreen, jackpots]
  );

  const jackpotsFinal = useMemo(() => {
    const list: (
      | IGamesCategoryPrepared
      | ICustomCategory
      | IPreparedProviderJackpot
      | ProviderJackpotContainer
    )[] = [...jackpotsContainers];

    return [
      // ...(inHouseJackpot ? [inHouseJackpot] : []),
      ...pipe(transpose, unnest)([categories, list])
    ];
  }, [jackpotsContainers, categories]);

  return jackpotsFinal;
};
