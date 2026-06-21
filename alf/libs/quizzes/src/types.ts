export type QuizQuestion = {
  title: { [key: string]: string }; // Optional text title
  images?: { [key: string]: string }; // Optional image URL
  answers: { [key: string]: string }[];
  correct_answer: number;
};

export type Quiz = {
  id: string;
  label: string;
  title: { [key: string]: string };
  image: string;
  questions: QuizQuestion[];
};

export type QuizData = {
  answers: number[]; // Array of answer indices: [0, 1, 2] means answered 3 questions
  showCompletionScreen?: boolean;
};

export type QuizzesState = {
  isLoaded: boolean;
  quizzes: Quiz[];
  data: {
    [key: string]: QuizData;
  };
};
