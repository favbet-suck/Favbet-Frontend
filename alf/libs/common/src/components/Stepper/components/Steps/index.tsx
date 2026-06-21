import { ComponentType, useEffect } from 'react';
import { scrollTo } from '@namespace/helpers';
import { useHistory } from '@namespace/router';
import { useStepperCtxActions } from '../../../../store/stepper';

export type StepType = {
  type: string;
  config?: {
    title?: string;
  };
  'data-role'?: string;
};

type StepsProps = {
  activeStep?: number;
  stepsMap: StepType[];
  componentsMap: Record<string, ComponentType<Record<string, unknown>>>;
  stepsClassNames: Record<string, string | undefined>;
  scrollElement?: HTMLElement | null;
};

export const Steps = ({
  activeStep = 1,
  stepsMap = [],
  componentsMap = {},
  stepsClassNames,
  scrollElement
}: StepsProps) => {
  const { goBack } = useHistory();
  const {
    GO_NEXT_STEP,
    SET_SUCCESS,
    SET_ERROR,
    SET_ERROR_CODE,
    GO_PREV_STEP,
    GO_TO_STEP,
    SET_FORM_DATA,
    GO_FIRST_STEP
  } = useStepperCtxActions();
  const { type, config = {} } = stepsMap[activeStep - 1] || {};
  const Step = componentsMap[type] || null;

  const onSuccess = (data: Record<string, unknown> = {}) => {
    if (activeStep < stepsMap.length) {
      return GO_NEXT_STEP({ ...data, activeStep });
    }
    return SET_SUCCESS();
  };

  const onError = (
    data: { error?: boolean; errorCode?: string | number } = {}
  ) => {
    const errorCode =
      typeof data.errorCode === 'string' || typeof data.errorCode === 'number'
        ? data.errorCode
        : '';
    const { error } = data;

    if (activeStep === stepsMap.length) {
      return SET_ERROR({ errorCode });
    }
    return SET_ERROR_CODE(errorCode, error);
  };

  const onGoBack = (data: Record<string, unknown> = {}) => {
    if (activeStep === 1) {
      return goBack();
    }
    return GO_PREV_STEP({ ...data, activeStep });
  };

  const onGoToStep = (
    formData: Record<string, unknown> = {},
    toStep = activeStep - 1,
    errorFields:
      | Array<{ key: string; message: string }>
      | Record<string, string> = []
  ) => GO_TO_STEP(toStep, formData, errorFields);

  useEffect(() => {
    scrollTo({ el: scrollElement });
  }, [type, scrollElement]);

  return (
    Step && (
      <Step
        onStepSuccess={onSuccess}
        onStepError={onError}
        setFormData={(data: Record<string, unknown>) => SET_FORM_DATA(data)}
        onGoBack={onGoBack}
        onGoToStep={onGoToStep}
        onGoFirst={(data: Record<string, unknown>) => GO_FIRST_STEP(data)}
        componentsMap={componentsMap}
        classNames={stepsClassNames}
        {...config}
      />
    )
  );
};
