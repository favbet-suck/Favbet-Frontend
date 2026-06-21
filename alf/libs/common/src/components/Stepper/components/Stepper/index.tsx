import { ComponentType, type ReactElement, useEffect } from 'react';
import clsx from 'clsx';
import { Box, StepLine } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Header } from '../../../../common/Header';
import { STEP_TYPES } from '../../../../constants';
import {
  useStepperCtxActions,
  useStepperCtxStore
} from '../../../../store/stepper';
import { Steps, StepType } from '../Steps';

import styles from './index.module.css';

export type StepperConfig = {
  headerColor?: string;
  isShowStepLine?: boolean;
  isShowStepLineOnSuccess?: boolean;
  isNewFinalTitle?: boolean;
  isNewHeaderGuestSections?: boolean;
  hideGuestContentHeader?: boolean;
};

export type StepsClassNames = {
  headerClassName?: string;
  headerClassNameDefault?: string;
  stepsWrapperClassName?: string;
  stepperWrapperClassName?: string;
  [key: string]: string | undefined;
};

export type StepComponentProps = Record<string, unknown> & {
  message?: string;
  header?: string;
  itemClassNames?: StepsClassNames;
};

export type StepperProps = {
  stepsMap: StepType[];
  componentsMap: Record<string, ComponentType<StepComponentProps>>;
  successMessage?: string;
  defaultActiveStep?: string | number;
  defaultFormData?: Record<string, unknown>;
  header?: string;
  isShowHeaderBeforeStepLine?: boolean;
  onChangeStep?: (activeStep: number, success: boolean) => void;
  config?: StepperConfig;
  stepsClassNames?: StepsClassNames;
  scrollElement?: HTMLElement | null;
};

export const Stepper = ({
  stepsMap,
  componentsMap,
  successMessage,
  defaultActiveStep,
  defaultFormData,
  header,
  isShowHeaderBeforeStepLine = false,
  onChangeStep = () => {},
  config = {},
  stepsClassNames = {},
  scrollElement
}: StepperProps): ReactElement => {
  const {
    headerClassName = '',
    headerClassNameDefault = '',
    stepsWrapperClassName = '',
    stepperWrapperClassName = '',
    ...restClassNames
  } = stepsClassNames;

  const { activeStep, success, error } = useStepperCtxStore([
    'activeStep',
    'success',
    'error'
  ]);
  const { SET_STEP, SET_FORM_DATA } = useStepperCtxActions();

  const {
    headerColor,
    isShowStepLine = true,
    isShowStepLineOnSuccess = true,
    isNewFinalTitle = false,
    isNewHeaderGuestSections = false,
    hideGuestContentHeader = false
  } = config;

  const { t } = useI18n();

  const SuccessComponent = componentsMap[STEP_TYPES.SUCCESS];
  const ErrorComponent = componentsMap[STEP_TYPES.ERROR];

  useEffect(() => {
    if (defaultActiveStep) {
      SET_STEP(defaultActiveStep);
    }
  }, [defaultActiveStep]);

  useEffect(
    () => onChangeStep(Number(activeStep), success),
    [activeStep, success]
  );

  useEffect(() => {
    if (defaultFormData) {
      SET_FORM_DATA(defaultFormData);
    }
  }, [defaultFormData]);

  if (success && SuccessComponent) {
    return (
      <Box
        align="center"
        direction="column"
        className={clsx([styles.stepperWrapper, stepperWrapperClassName])}
      >
        {isShowStepLineOnSuccess && (
          <Box
            className={clsx([styles.stepLineWrapper, stepsWrapperClassName])}
          >
            <StepLine
              steps={stepsMap}
              activeStep={Number(activeStep) + 1}
              classNames={restClassNames}
            />
          </Box>
        )}
        {isShowStepLineOnSuccess && (
          <Header
            header={isNewFinalTitle ? t('passwordRecovery.newHeader') : header}
            className={clsx([
              styles.header,
              headerClassNameDefault,
              headerClassName
            ])}
          />
        )}
        <SuccessComponent message={successMessage} />
      </Box>
    );
  }

  if (error && ErrorComponent) {
    return (
      <ErrorComponent
        header={isNewFinalTitle ? t('passwordRecovery.newHeader') : header}
        itemClassNames={stepsClassNames}
      />
    );
  }

  return (
    <Box
      direction="column"
      align="center"
      className={clsx([styles.stepperWrapper, stepperWrapperClassName])}
    >
      <Box
        className={
          isShowHeaderBeforeStepLine ? styles.headerFirst : styles.stepLineFirst
        }
      >
        {isShowStepLine && (
          <Box
            className={clsx([styles.stepLineWrapper, stepsWrapperClassName])}
          >
            <StepLine
              steps={stepsMap}
              activeStep={Number(activeStep)}
              classNames={restClassNames}
            />
          </Box>
        )}
        {!isNewHeaderGuestSections && !hideGuestContentHeader && (
          <Header
            header={header}
            color={headerColor}
            className={clsx([
              styles.header,
              headerClassNameDefault,
              headerClassName
            ])}
          />
        )}
      </Box>

      <Steps
        activeStep={Number(activeStep)}
        stepsMap={stepsMap}
        componentsMap={componentsMap}
        stepsClassNames={stepsClassNames}
        scrollElement={scrollElement}
      />
    </Box>
  );
};
