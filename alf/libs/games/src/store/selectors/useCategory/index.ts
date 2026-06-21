import { path } from 'ramda';
import type { IGamesCategory } from '../../../types';
import { useGamesStore } from '../../store';

export const useCategory = (categoryId: string, feedName: string) =>
  useGamesStore(
    path<IGamesCategory>(['feeds', feedName, 'categories', 'data', categoryId])
  );
