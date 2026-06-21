import { prepareDate, PrepareDateParams } from './index';

const mockToFormat = jest.fn();
const f = {
  getDateTime: jest.fn(() => ({ toFormat: mockToFormat }))
} as unknown as PrepareDateParams['f'];

describe('prepareDate', () => {
  it('if newDate is falsy value, should return newDate as is', () => {
    const result = prepareDate({
      newDate: null,
      dateValueFormat: 'MM/yy' as PrepareDateParams['dateValueFormat'],
      f
    });

    expect(result).toBe(null);
  });

  it('if newDate cannot be converted into timestamp, should return stringified error message', () => {
    const result = prepareDate({
      newDate: new Date('invalid value'),
      dateValueFormat: 'MM/yy' as PrepareDateParams['dateValueFormat'],
      f
    });

    expect(result).toBe('Invalid Date');
  });

  it('if newDate is a valid date, should call getDateTime with correct arguments', () => {
    const newDate = new Date(
      'Tue Nov 01 2024 00:00:00 GMT+0200 (Eastern European Standard Time)'
    );
    const dateValueFormat = 'MM/yy' as PrepareDateParams['dateValueFormat'];
    const expected = {
      date: newDate,
      withTZ: false
    };

    prepareDate({
      newDate,
      dateValueFormat,
      f
    });

    expect(f.getDateTime).toHaveBeenCalledWith(expected);
  });

  it('if newDate is a valid date, should call toFormat with correct arguments', () => {
    const newDate = new Date(
      'Tue Nov 01 2024 00:00:00 GMT+0200 (Eastern European Standard Time)'
    );
    const dateValueFormat = 'MM/yy' as PrepareDateParams['dateValueFormat'];

    prepareDate({
      newDate,
      dateValueFormat,
      f
    });

    expect(mockToFormat).toHaveBeenCalledWith(dateValueFormat);
  });
});
