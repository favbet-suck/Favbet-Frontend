import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useRegistrationBonusTimer } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import { NoBonusConfirmationPage } from './NoBonusConfirmationPage';
import { SelectBonusPage } from './SelectBonusPage';

import styles from './index.module.css';

const BonusSelection = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const { push } = useHistory();
  const { deposit } = useGeneralRoutes();
  const { bonusesAfterRegistrationConfig = {} } = useOtherSettings();
  const { bonusDuration } = bonusesAfterRegistrationConfig;
  const { f } = useI18n();
  const registrationDate = useUserStore('registrationDate');

  const time = useRegistrationBonusTimer(registrationDate, f, {
    seconds: bonusDuration
  });

  useEffect(() => {
    if (time <= 0) {
      push(deposit);
    }
  }, []);

  const handleNextStep = (): void => {
    setCurrentStep(1);
  };

  const handlePreviousStep = (): void => {
    setCurrentStep(0);
  };

  const handleClose = (): void => {
    push(deposit);
  };

  return (
    <Box className={styles.bonusSelectionContainer}>
      <Box className={styles.bg} />
      <img
        src="/images/welcomeBonusPopup/popup_bg.svg"
        className={styles.activeBg}
        alt=""
      />
      <img
        src="/images/welcomeBonusPopup/popup_underline.svg"
        alt=""
        className={styles.activeUnderline}
      />
      <Box
        className={clsx([
          styles.stepContainer,
          currentStep === 0 ? styles.active : styles.hidden
        ])}
      >
        <SelectBonusPage onNextStep={handleNextStep} />
      </Box>

      <Box
        className={clsx([
          styles.stepContainer,
          currentStep === 1 ? styles.active : styles.hidden
        ])}
      >
        <NoBonusConfirmationPage
          onPreviousStep={handlePreviousStep}
          onClose={handleClose}
        />
      </Box>
    </Box>
  );
};

export default BonusSelection;
