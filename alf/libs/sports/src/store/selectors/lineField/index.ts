import { path } from 'ramda';
import { useSportsbookStore } from '../../store';
import type { Line, LineKey, SportsBook } from '../../types';

type Field = keyof Line;

export const selectLineField = <F extends Field>(lineKey: LineKey, field: F) =>
  path<Line[F]>(['lines', lineKey, field]) as (obj: SportsBook) => Line[F];

export const useLineField = <F extends Field>(lineKey: LineKey, field: F) =>
  useSportsbookStore(selectLineField(lineKey, field));

// static selector
export const getLineField = <F extends Field>(lineKey: LineKey, field: F) =>
  selectLineField(lineKey, field)(useSportsbookStore.getState());
