import {
  COEF_TYPE_AMERICAN,
  COEF_TYPE_DECIMAL,
  COEF_TYPE_FRACTION,
  COEF_TYPE_HONKONG
} from '@namespace/helpers';
import { calcCoef } from './index';

describe('outcomeCalculation/utils', () => {
  it('Convertor to American type when coef int', async () => {
    const result518 = calcCoef(COEF_TYPE_AMERICAN, '5.18');
    expect(typeof result518).toBe('string');
    expect(result518).toEqual('+418');
    const result2021 = calcCoef(COEF_TYPE_AMERICAN, '20.21');
    expect(typeof result2021).toBe('string');
    expect(result2021).toEqual('+1921');
    const result6053 = calcCoef(COEF_TYPE_AMERICAN, '60.53');
    expect(typeof result6053).toBe('string');
    expect(result6053).toEqual('+5953');
    const result117 = calcCoef(COEF_TYPE_AMERICAN, '1.17');
    expect(typeof result117).toBe('string');
    expect(result117).toEqual('-588');
    const result198 = calcCoef(COEF_TYPE_AMERICAN, '1.98');
    expect(typeof result198).toBe('string');
    expect(result198).toEqual('-102');
  });

  it('Convertor to American type when coef int', async () => {
    const result518 = calcCoef(COEF_TYPE_HONKONG, '5.18');
    expect(typeof result518).toBe('string');
    expect(result518).toEqual('4.18');
    const result2021 = calcCoef(COEF_TYPE_HONKONG, '20.21');
    expect(typeof result2021).toBe('string');
    expect(result2021).toEqual('19.21');
    const result6053 = calcCoef(COEF_TYPE_HONKONG, '60.53');
    expect(typeof result6053).toBe('string');
    expect(result6053).toEqual('59.53');
    const result117 = calcCoef(COEF_TYPE_HONKONG, '1.17');
    expect(typeof result6053).toBe('string');
    expect(result117).toEqual('0.17');
    const result198 = calcCoef(COEF_TYPE_HONKONG, '1.98');
    expect(typeof result198).toBe('string');
    expect(result198).toEqual('0.98');
  });

  it('Convertor to Fraction type when coef int', async () => {
    const result518 = calcCoef(COEF_TYPE_FRACTION, '5.18');
    expect(typeof result518).toBe('string');
    expect(result518).toEqual('209/50');
    const result2021 = calcCoef(COEF_TYPE_FRACTION, '20.21');
    expect(typeof result2021).toBe('string');
    expect(result2021).toEqual('1921/100');
    const result6053 = calcCoef(COEF_TYPE_FRACTION, '60.53');
    expect(typeof result6053).toBe('string');
    expect(result6053).toEqual('5953/100');
    const result117 = calcCoef(COEF_TYPE_FRACTION, '1.17');
    expect(typeof result117).toBe('string');
    expect(result117).toEqual('17/100');
    const result198 = calcCoef(COEF_TYPE_FRACTION, '1.98');
    expect(typeof result198).toBe('string');
    expect(result198).toEqual('49/50');
  });

  it('Return default value for Decimal type when coef int', async () => {
    const result518 = calcCoef(COEF_TYPE_DECIMAL, '5.18');
    expect(typeof result518).toBe('string');
    expect(result518).toEqual('5.18');
    const result2021 = calcCoef(COEF_TYPE_DECIMAL, '20.21');
    expect(typeof result2021).toBe('string');
    expect(result2021).toEqual('20.21');
    const result6053 = calcCoef(COEF_TYPE_DECIMAL, '60.53');
    expect(typeof result6053).toBe('string');
    expect(result6053).toEqual('60.53');
    const result117 = calcCoef(COEF_TYPE_DECIMAL, '1.17');
    expect(typeof result117).toBe('string');
    expect(result117).toEqual('1.17');
    const result198 = calcCoef(COEF_TYPE_DECIMAL, '1.98');
    expect(typeof result198).toBe('string');
    expect(result198).toEqual('1.98');
  });

  it('Check convertor when coef string', async () => {
    const result518 = calcCoef(COEF_TYPE_AMERICAN, '5.18');
    expect(typeof result518).toBe('string');
    expect(result518).toEqual('+418');
    const result121 = calcCoef(COEF_TYPE_AMERICAN, '1.21');
    expect(typeof result121).toBe('string');
    expect(result121).toEqual('-476');
    const result6053 = calcCoef(COEF_TYPE_HONKONG, '60.53');
    expect(typeof result6053).toBe('string');
    expect(result6053).toEqual('59.53');
    const result117 = calcCoef(COEF_TYPE_HONKONG, '1.17');
    expect(typeof result117).toBe('string');
    expect(result117).toEqual('0.17');
    const result867 = calcCoef(COEF_TYPE_FRACTION, '8.67');
    expect(typeof result867).toBe('string');
    expect(result867).toEqual('767/100');
    const result718 = calcCoef(COEF_TYPE_FRACTION, '7.18');
    expect(typeof result718).toBe('string');
    expect(result718).toEqual('309/50');
    const result333 = calcCoef(COEF_TYPE_DECIMAL, '33.3');
    expect(typeof result333).toBe('string');
    expect(result333).toEqual('33.3');
    const result201 = calcCoef(COEF_TYPE_DECIMAL, '2.01');
    expect(typeof result201).toBe('string');
    expect(result201).toEqual('2.01');
  });
});
