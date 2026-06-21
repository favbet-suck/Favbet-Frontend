import { useEffect } from 'react';
import { Box } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { quizzesActions, useQuizzesStore } from '../../store';
import { Quiz } from '../../types';

import styles from './index.module.css';

const { FETCH_QUIZZES } = quizzesActions;

const getLabelColor = (label: string): string => {
  if (label === 'hard') {
    return 'red';
  }
  if (label === 'medium') {
    return 'yellow';
  }
  return 'green';
};

export const QuizzesList = () => {
  const { t, language } = useI18n();
  const { isLoaded, quizzes, data } = useQuizzesStore();

  useEffect(() => {
    if (!isLoaded) {
      FETCH_QUIZZES();
    }
  }, [isLoaded]);

  if (!isLoaded || !quizzes.length) {
    return null;
  }

  // Sort quizzes: in-progress first (sorted by most progress), then available, then completed
  const sortedQuizzes = [...quizzes].sort((a: Quiz, b: Quiz) => {
    const aQuizData = data[a.id];
    const aAnswersArray = aQuizData?.answers || [];
    const aTotalQuestions = a.questions?.length ?? 0;
    const aAnsweredCount = aAnswersArray.length;
    const aIsCompleted = aAnsweredCount >= aTotalQuestions;
    const aHasStarted = aAnswersArray.length > 0;

    const bQuizData = data[b.id];
    const bAnswersArray = bQuizData?.answers || [];
    const bTotalQuestions = b.questions?.length ?? 0;
    const bAnsweredCount = bAnswersArray.length;
    const bIsCompleted = bAnsweredCount >= bTotalQuestions;
    const bHasStarted = bAnswersArray.length > 0;

    // Assign priority: 1 = in-progress, 2 = available, 3 = completed
    let aPriority = 3; // completed
    if (aHasStarted && !aIsCompleted) {
      aPriority = 1; // in-progress
    } else if (!aHasStarted) {
      aPriority = 2; // available
    }

    let bPriority = 3; // completed
    if (bHasStarted && !bIsCompleted) {
      bPriority = 1; // in-progress
    } else if (!bHasStarted) {
      bPriority = 2; // available
    }

    // First sort by priority
    if (aPriority !== bPriority) {
      return aPriority - bPriority;
    }

    // Within in-progress quizzes, sort by number of answers (descending - most progress first)
    if (aPriority === 1 && bPriority === 1) {
      return bAnsweredCount - aAnsweredCount;
    }

    return 0;
  });

  const content = sortedQuizzes.map((quiz: Quiz) => {
    const localizedTitle = quiz.title[language] ?? quiz.title.en;
    const quizData = data[quiz.id];
    const answersArray = quizData?.answers || [];
    const totalQuestions = quiz.questions?.length ?? 0;
    const answeredCount = answersArray.length;
    const isCompleted = answeredCount >= totalQuestions;

    const hasStarted = answersArray.length > 0;
    let progressText = t('quizzes.progress.available');
    if (isCompleted) {
      progressText = t('quizzes.progress.completed');
    }

    return (
      <LocalizedLink
        key={quiz.id}
        className={styles.quizCard}
        to={`/quizz-details/${quiz.id}`}
      >
        <Box className={styles.quizCardImageContainer}>
          {quiz.image && (
            <Box
              component="img"
              className={styles.quizCardImage}
              src={`/minio/quizzes/images/${quiz.image}`}
              alt={localizedTitle}
            />
          )}
          <Box
            className={styles.quizCardLabel}
            style={{ backgroundColor: getLabelColor(quiz.label) }}
          >
            {t(`quizzes.labels.${quiz.label}`)}
          </Box>
          <Box className={styles.quizCardTitle}>{localizedTitle}</Box>
        </Box>
        <Box className={styles.quizCardBody}>
          {hasStarted && !isCompleted ? (
            <Box direction="column" gap="xs">
              <Box className={styles.quizCardMeta}>
                <span>{t('quizzes.progress.progress')}:</span>
                <span>
                  {Math.round(
                    Math.min((answeredCount / totalQuestions) * 100, 100)
                  )}
                  &nbsp;%
                </span>
              </Box>
              <Box className={styles.customProgressBar}>
                <Box
                  className={styles.customProgressBarFill}
                  style={{
                    width: `${Math.round(Math.min((answeredCount / totalQuestions) * 100, 100))}%`
                  }}
                />
              </Box>
            </Box>
          ) : (
            <Box className={styles.progressText}>{progressText}</Box>
          )}
        </Box>
      </LocalizedLink>
    );
  });

  return (
    <>
      <Box
        direction="column"
        className={styles.titleWrapper}
        justify="center"
        align="center"
        gap="xs"
      >
        <span className={styles.titleText}>{t('quizzes.list.title')}</span>
        <span className={styles.subTitleText}>
          {t('quizzes.list.subtitle')}
        </span>
      </Box>
      <Box className={styles.quizzesListWrapper}>
        <Box className={styles.quizzesList}>{content}</Box>
      </Box>
    </>
  );
};
