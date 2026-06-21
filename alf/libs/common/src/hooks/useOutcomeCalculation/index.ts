import { useCallback } from 'react';
import {
  COEF_TYPE_AMERICAN,
  COEF_TYPE_FRACTION,
  COEF_TYPE_HONKONG
} from '@namespace/helpers';
import { useCoefTypeStore } from '@namespace/user/src/storeCoefType';
import { calcCoef } from './utils';

export type CoefType =
  | typeof COEF_TYPE_AMERICAN
  | typeof COEF_TYPE_FRACTION
  | typeof COEF_TYPE_HONKONG
  | string;

type UseOutcomeCalculationResult = (coef: number | string) => string;

export const useOutcomeCalculation = (): UseOutcomeCalculationResult => {
  // to common
  const coefType = useCoefTypeStore('coefType');

  return useCallback(
    (coef: number | string): string =>
      calcCoef(coefType, Number(coef).toFixed(2)),
    [coefType]
  );
};
