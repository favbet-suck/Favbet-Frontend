import { useCallback, useRef } from 'react';
import { useFormContext } from 'react-hook-form';
import { useDidUpdateEffect } from '@namespace/helpers';
import { parseCnp } from '../../utils';
import { useParsePin } from '../useParsePin';

const STATES = {
  IDLE: 'IDLE',
  VALIDATING: 'VALIDATING',
  PARSING: 'PARSING'
} as const;

type State = (typeof STATES)[keyof typeof STATES];

type ParsedPinData = Awaited<ReturnType<typeof parseCnp>> & { pin: string };

export type FlowData = {
  isValidationPassed?: boolean;
  parsed?: ParsedPinData | null;
  error?: Error | null;
};

type UsePinParsingFlowParams = {
  name: string;
  onStateChange?: (state: State, data?: FlowData) => void;
};

export const usePinParsingFlow = ({
  name,
  onStateChange
}: UsePinParsingFlowParams) => {
  const parsingProcessState = useRef<State>(STATES.IDLE);
  const lastValidatedValue = useRef<string | null>(null);
  const delayedExecutionFnRef = useRef<((data?: FlowData) => void) | undefined>(
    undefined
  );

  const parser = useParsePin();

  const transition = useCallback(
    (to: State, data?: FlowData) => {
      parsingProcessState.current = to;

      onStateChange?.(parsingProcessState.current, data);
    },
    [onStateChange]
  );

  const init = useCallback(
    (fn: (data?: FlowData) => void) => {
      delayedExecutionFnRef.current = fn;

      transition(STATES.VALIDATING);
    },
    [transition]
  );

  const complete = useCallback(
    (data?: FlowData) => {
      transition(STATES.IDLE, data);

      delayedExecutionFnRef.current?.(data);
      delayedExecutionFnRef.current = undefined;
    },
    [transition]
  );

  const parse = useCallback(
    async (value: string, stateData?: FlowData) => {
      transition(STATES.PARSING, stateData);

      const { data, error } = await parser.run(value);

      complete({ parsed: data, error });
    },
    [complete, parser, transition]
  );

  const {
    getValues,
    formState: { errors, isValidating }
  } = useFormContext();

  useDidUpdateEffect(() => {
    const value = getValues()[name];
    const isValueChanged = value !== lastValidatedValue.current;
    const isValidatingState = parsingProcessState.current === STATES.VALIDATING;
    const isPinValidated = isValidatingState && isValueChanged && !isValidating;
    const isPinValidationPassed = isPinValidated && !errors[name];

    if (isPinValidated) {
      lastValidatedValue.current = value;
    } else {
      if (isValidatingState && !isValidating) {
        complete();
      }

      return;
    }

    const stateData = { isValidationPassed: isPinValidationPassed };

    if (isPinValidationPassed) {
      parse(value, stateData);
    } else {
      complete(stateData);
    }
  }, [isValidating]);

  const handleStart = useCallback(
    (cb: (data?: FlowData) => void) => {
      init(cb);
    },
    [init]
  );

  return { start: handleStart, parser };
};
