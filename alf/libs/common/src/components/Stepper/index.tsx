import { ComponentType, type ReactElement } from 'react';
import { StepperProvider } from '../../store/stepper/context';
import {
  StepComponentProps,
  Stepper,
  StepperConfig,
  StepsClassNames
} from './components/Stepper';
import { StepType } from './components/Steps';

type StepperWrapperProps = {
  stepsMap?: StepType[];
  componentsMap?: Record<string, ComponentType<StepComponentProps>>;
  defaultActiveStep?: string | number;
  defaultFormData?: Record<string, unknown>;
  successMessage?: string;
  header?: string;
  onChangeStep?: (activeStep: number) => void;
  config?: StepperConfig;
  stepsClassNames?: StepsClassNames;
  isShowHeaderBeforeStepLine?: boolean;
  scrollElement?: HTMLElement | null;
};

export const StepperWrapper = ({
  stepsMap = [],
  componentsMap = {},
  defaultActiveStep,
  defaultFormData = {},
  successMessage,
  header = '',
  onChangeStep = () => {},
  config = {},
  stepsClassNames,
  isShowHeaderBeforeStepLine,
  scrollElement
}: StepperWrapperProps): ReactElement => (
  <StepperProvider>
    <Stepper
      stepsClassNames={stepsClassNames}
      onChangeStep={onChangeStep}
      header={header}
      stepsMap={stepsMap}
      config={config}
      successMessage={successMessage}
      defaultActiveStep={defaultActiveStep}
      defaultFormData={defaultFormData}
      componentsMap={componentsMap}
      scrollElement={scrollElement}
      isShowHeaderBeforeStepLine={isShowHeaderBeforeStepLine}
    />
  </StepperProvider>
);
