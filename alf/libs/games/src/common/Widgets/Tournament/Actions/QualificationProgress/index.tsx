import { AText, ATextBreedProps, Box, ProgressBar } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import type { QualificationProgress as QualificationProgressType } from '@namespace/promotions/src/store/types';

import styles from './index.module.css';

type Props = {
  progress?: QualificationProgressType;
  classNames?: { qualificationProgressWrapper?: string };
  progressColor?: string;
  containerColor?: string;
  textSize?: 'xs' | 's' | 'm' | 'l' | 'xl';
  labelColor?: string;
  valueColor?: string;
  labelBreed?: ATextBreedProps;
  valueBreed?: ATextBreedProps;
  progressBarClassNames?: Record<string, string>;
};

export const QualificationProgress = ({
  progress,
  classNames = {},
  progressColor = 'accent_color_3',
  containerColor = 'po_txt_color_3',
  textSize = 'l',
  labelColor = 'txt_color_4',
  valueColor = 'txt_color_4',
  labelBreed = 'RU',
  valueBreed = 'B',
  progressBarClassNames = {}
}: Props) => {
  const { t } = useI18n();

  const { qualificationProgressWrapper = '' } = classNames;

  return (
    <Box
      className={qualificationProgressWrapper}
      direction="column"
      align="center"
    >
      <Box
        padding="0 0 s 0"
        className={styles.qualificationProgressLabelWrapper}
      >
        <Box padding="0 xs 0 0">
          <AText breed={labelBreed} size={textSize} color={labelColor}>
            {t('web.tournaments.lobby.qualification')}:
          </AText>
        </Box>
        <AText
          breed={valueBreed}
          size={textSize}
          color={valueColor}
          className={styles.qualificationProgressStepsText}
        >
          {progress?.qualificationBets} / {progress?.bets}
        </AText>
      </Box>
      <ProgressBar
        currentValue={progress?.qualificationBets ?? 0}
        totalValue={progress?.bets ?? 0}
        progressColor={progressColor}
        containerColor={containerColor}
        classNames={progressBarClassNames}
      />
    </Box>
  );
};
