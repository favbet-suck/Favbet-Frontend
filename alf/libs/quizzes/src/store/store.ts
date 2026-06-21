import { persist } from 'zustand/middleware';
import {
  createHookStore,
  createUseSelector,
  STORE_NAMES
} from '@namespace/helpers-store';
import { QuizzesState } from '../types';

export const initialState: QuizzesState = {
  isLoaded: false,
  quizzes: [],
  data: {}
};

export const useQuizzesStore = createHookStore<QuizzesState>(
  STORE_NAMES.QUIZZES,
  initialState,
  [
    [
      persist,
      {
        name: 'quizzes_progress',
        partialize: (state: QuizzesState) => ({
          data: state.data
        })
      }
    ]
  ]
);

export const useArticlesSelector =
  createUseSelector<QuizzesState>(useQuizzesStore);
