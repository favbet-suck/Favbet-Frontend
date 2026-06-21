import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory, useRouteParams } from '@namespace/router';
import { quizzesActions, useQuizzesStore } from '../../store';
import { Quiz } from '../../types';

import styles from './index.module.css';

const { FETCH_QUIZZES, ANSWER_QUIZ, SET_SHOW_COMPLETION_SCREEN } =
  quizzesActions;

export const QuizDetails = () => {
  const { id } = useRouteParams(`/quizz-details/:id`);
  const { language, t } = useI18n();
  const { replace } = useHistory();
  const { isLoaded, quizzes, data } = useQuizzesStore();
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!isLoaded) {
      FETCH_QUIZZES();
    }
  }, [isLoaded]);

  useEffect(() => {
    if (isLoaded && id) {
      const quiz = quizzes.find((q: Quiz) => q.id === id);
      if (quiz) {
        const quizData = data[id];
        const answersArray = quizData?.answers || [];
        const totalQuestions = quiz.questions.length;
        const isCompleted = answersArray.length >= totalQuestions;
        // If quiz is completed and we haven't set showCompletionScreen yet, show it
        if (isCompleted && !quizData?.showCompletionScreen && !isSubmitted) {
          SET_SHOW_COMPLETION_SCREEN(id, true);
        }
      }
    }
  }, [isLoaded, id, quizzes, data, isSubmitted]);

  if (!isLoaded || !id) {
    return null;
  }

  const quiz = quizzes.find((q: Quiz) => q.id === id);

  if (!quiz) {
    return null;
  }

  const quizData = data[id];
  const answersArray = quizData?.answers || [];
  // If submitted, show the question we just answered (for feedback), otherwise show next question
  const displayQuestionIndex = isSubmitted
    ? answersArray.length - 1
    : answersArray.length;
  const currentQuestion = quiz.questions[displayQuestionIndex] ?? {};
  const totalQuestions = quiz.questions.length;
  const isCompleted = answersArray.length >= totalQuestions;

  // Calculate correct count by comparing stored answers with correct answers
  const calculateCorrectCount = () => {
    let correctCount = 0;
    answersArray.forEach((answerIndex: number, questionIndex: number) => {
      if (quiz.questions[questionIndex]?.correct_answer === answerIndex) {
        correctCount++;
      }
    });

    return correctCount;
  };

  const correctAnswersCount = calculateCorrectCount();

  // Get the selected answer from store if we're showing feedback
  const storedAnswerForCurrentQuestion =
    isSubmitted && answersArray.length > 0
      ? answersArray[displayQuestionIndex]
      : null;

  // Show completion screen
  if (isCompleted && quizData?.showCompletionScreen) {
    return (
      <Box
        direction="column"
        className={clsx(styles.quizWrapper, styles.completionWrapper)}
      >
        <Box direction="column" className={styles.completionCard}>
          <Box className={styles.completionImageBlock}>
            <img
              src="/minio/quizzes/images/success.png"
              alt="Quiz Completed"
              className={styles.completionImage}
            />
            <Box className={styles.completionTitle}>
              {t('quizzes.completed.title')}
            </Box>
          </Box>
          <Box direction="column" className={styles.completionContent}>
            <Box className={styles.completionSubtitle}>
              {t('quizzes.completed.subtitle')}
            </Box>
            <Box className={styles.completionResult}>
              {t('quizzes.completed.result', [
                correctAnswersCount,
                totalQuestions
              ])}
            </Box>
          </Box>
        </Box>
        <Box className={styles.homeButtonWrapper}>
          <Button size="xl" onClick={() => replace('/')}>
            {t('quizzes.completed.button')}
          </Button>
        </Box>
      </Box>
    );
  }

  // Show current question
  const localizedQuestionTitle =
    currentQuestion?.title?.[language] ?? currentQuestion?.title?.en ?? '';

  if (
    isCompleted &&
    !localizedQuestionTitle &&
    quizData?.showCompletionScreen
  ) {
    return null;
  }

  const questionImage = currentQuestion.images?.[language] ?? null;
  const localizedAnswers = currentQuestion?.answers?.map(
    (answer: { [key: string]: string }) =>
      answer?.[language] ?? answer?.en ?? ''
  );

  const handleAnswerClick = (answerIndex: number) => {
    if (isSubmitted) {
      return;
    } // Do not allow changing after submit
    // Save answer to store immediately when user selects an answer
    ANSWER_QUIZ(id, answerIndex);
    setIsSubmitted(true);
  };

  const handleNextQuestion = () => {
    if (!isSubmitted) {
      return;
    }
    // If this is the last question, show completion screen
    if (answersArray.length >= totalQuestions) {
      SET_SHOW_COMPLETION_SCREEN(id, true);
      // Scroll to top smoothly
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    // Answer already saved, move to next question by resetting submitted state
    setIsSubmitted(false);
    // Scroll to top smoothly after answering
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Progress based on answered questions, not current question
  const progressPercentage = (answersArray.length / totalQuestions) * 100;
  const localizedQuizTitle = quiz.title[language] ?? quiz.title.en;

  return (
    <Box direction="column" className={styles.quizWrapper}>
      <Box direction="column" className={styles.quizHeader}>
        <Box
          gap="m"
          align="center"
          onClick={() => replace('/')}
          bottom="m"
          className={styles.quizHeaderTitle}
        >
          <Icon
            className={styles.quizHeaderIcon}
            size="m"
            name="icons/general/nav/back"
            color="bg_color_9"
          />
          <Box className={styles.quizTitle}>{localizedQuizTitle}</Box>
        </Box>
        <Box className={styles.quizProgress}>
          <Box>
            {t('quizzes.progress.question')} {displayQuestionIndex + 1}
          </Box>
          {Math.round(progressPercentage)} %
        </Box>
        <Box className={styles.progressBar}>
          <Box
            className={styles.progressBarFill}
            style={{ width: `${progressPercentage}%` }}
          />
        </Box>
      </Box>
      <Box direction="column" className={styles.questionWrapper}>
        <Box direction="column" className={styles.questionTitle} bottom="ms">
          {questionImage && (
            <Box className={styles.imageContainer}>
              <img
                src={questionImage}
                alt={localizedQuestionTitle}
                className={styles.questionImage}
              />
            </Box>
          )}
          {localizedQuestionTitle}
        </Box>
        <Box className={styles.answersBlock}>
          {localizedAnswers?.map((answer: string, index: number) => {
            const isSelected =
              isSubmitted && storedAnswerForCurrentQuestion === index;
            const isCorrect = index === currentQuestion.correct_answer;

            const labelClasses = [
              styles.radioLabel,
              isSubmitted && isCorrect && styles.radioLabelCorrect,
              isSubmitted &&
                isSelected &&
                !isCorrect &&
                styles.radioLabelIncorrect
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <Box
                key={`${displayQuestionIndex}-${answer}`}
                className={labelClasses}
                onClick={() => !isSubmitted && handleAnswerClick(index)}
              >
                <Box className={styles.customRadio}>
                  <Box className={styles.radioBox}>
                    {isSelected && <Box className={styles.radioCircle} />}
                  </Box>
                </Box>
                <span className={styles.radioText}>{answer}</span>
              </Box>
            );
          })}
        </Box>
        {isSubmitted && (
          <Box className={styles.nextButtonWrapper}>
            <Button onClick={handleNextQuestion} size="l">
              {answersArray.length >= totalQuestions
                ? t('quizzes.next.completedButton')
                : t('quizzes.next.button')}
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
};
