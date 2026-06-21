import Fraction from 'fraction.js';
import {
  COEF_TYPE_AMERICAN,
  COEF_TYPE_FRACTION,
  COEF_TYPE_HONKONG
} from '@namespace/helpers';
import { CoefType } from '../index';

function fractionalConverter(coeff: number): string {
  if (coeff === 2) {
    return 'Evs (1/1)';
  }
  const { n, d } = new Fraction(coeff - 1);
  return `${n}/${d}`;
}

function americanConvert(coeff: number): string {
  return coeff < 2
    ? `-${Math.round(100 / Number((coeff - 1).toFixed(2)))}`
    : `+${Math.round(100 * (coeff - 1))}`;
}

export function calcCoef(coefType: CoefType, coef: string): string {
  const parsed = Number(coef);

  switch (coefType) {
    case COEF_TYPE_AMERICAN:
      return americanConvert(parsed);
    case COEF_TYPE_FRACTION:
      return fractionalConverter(parsed);
    case COEF_TYPE_HONKONG:
      return (parsed - 1).toFixed(2);
    default:
      return coef;
  }
}
