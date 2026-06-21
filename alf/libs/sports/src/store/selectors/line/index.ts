import { path } from 'ramda';
import { useSportsbookStore } from '../../store';
import type { Line, LineKey } from '../../types';

export const selectLineByKey = (lineKey: LineKey) =>
  path<Line>(['lines', lineKey]);

export const useLine = (lineKey: LineKey) =>
  useSportsbookStore(selectLineByKey(lineKey));
