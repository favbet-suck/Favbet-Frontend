import type { BaseStore } from '@namespace/helpers-store';
import { QuizzesState } from '../types';
import { useQuizzesStore } from './store';

export const actionsCreator = ({ setState }: BaseStore<QuizzesState>) => ({
  FETCH_QUIZZES: async () => {
    try {
      const quizzes = await fetch('/minio/quizzes/general.json').then((res) =>
        res.json()
      );

      setState({ quizzes });
    } finally {
      setState({ isLoaded: true });
    }
  },
  ANSWER_QUIZ: (quizId: string, answerIndex: number) => {
    setState((state: QuizzesState) => {
      const newData = { ...state.data };
      const currentData = newData[quizId] || { answers: [] };
      newData[quizId] = {
        ...currentData,
        answers: [...currentData.answers, answerIndex]
      };

      return { data: newData };
    });
  },
  SET_SHOW_COMPLETION_SCREEN: (quizId: string, show: boolean) => {
    setState((state: QuizzesState) => {
      const newData = { ...state.data };
      const currentData = newData[quizId] || { answers: [] };
      newData[quizId] = {
        ...currentData,
        showCompletionScreen: show
      };

      return { data: newData };
    });
  }
});

export const quizzesActions = actionsCreator(useQuizzesStore);
