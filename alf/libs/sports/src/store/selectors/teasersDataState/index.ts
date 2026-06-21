import { path } from 'ramda';
import { useSportsbookStore } from '../../store';
import type { LineKey } from '../../types';

export const selectTeasersLoadedByLineKey = (lineKey: LineKey) =>
  path<boolean | undefined>(['teasersDataState', lineKey]);

export const useTeasersLoadedByLineKey = (
  lineKey: LineKey
): boolean | undefined =>
  useSportsbookStore(selectTeasersLoadedByLineKey(lineKey));
