import { FFunction } from '@namespace/i18n';
import { limitFormat } from './index';

type MockDateTime = Pick<ReturnType<FFunction['getDateTime']>, 'toFormat'>;

const createMockF = (formattedDate: string): FFunction => {
  return {
    getDateTime: (): MockDateTime => ({
      toFormat: () => formattedDate
    })
  } as FFunction;
};

describe('libs/responsible-gambling/utils/limitFormat', () => {
  it('should return empty string', () => {
    const mockF = createMockF('');
    const result = limitFormat(undefined, { f: mockF, format: '' });
    const expected = '';

    expect(result).toBe(expected);
  });

  it('should return valid date', () => {
    const value = 1;
    const mockF = createMockF('01.01.1970 | 00:00');
    const format = 'dd.MM.yyyy | HH:mm';
    const result = limitFormat(value, { f: mockF, format });
    const expected = '01.01.1970 | 00:00';

    expect(result).toBe(expected);
  });
});
