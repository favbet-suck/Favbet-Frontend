import { birthDateValidate } from './index';

const minDateOffset = 90;
const maxDateOffset = 18;

type DateConfig = {
  date?: string;
};

type DateUtils = {
  getFormats: () => { CLIENT_API: string };
  getDateTime: (config?: DateConfig) => {
    valueOf: () => number;
    startOf: (unit: string) => Date;
    minus: (years: number) => {
      startOf: (unit: string) => Date;
    };
  };
};

describe('libs/validators/birthDateValidate', () => {
  const mockDateUtils: DateUtils = {
    getFormats: () => ({ CLIENT_API: 'yyyy-MM-dd' }),

    getDateTime: (config?: DateConfig) => {
      const baseDate = config?.date
        ? new Date(config.date)
        : new Date(2024, 0, 15);

      return {
        valueOf: () => baseDate.getTime(),

        startOf: (unit: string) => {
          const d = new Date(baseDate);

          if (unit === 'day') {
            d.setHours(0, 0, 0, 0);
          }

          return d;
        },

        minus: (years: number) => {
          const d = new Date(baseDate);
          d.setFullYear(d.getFullYear() - years);

          return {
            startOf: (unit: string) => {
              const result = new Date(d);

              if (unit === 'day') {
                result.setHours(0, 0, 0, 0);
              }

              return result;
            }
          };
        }
      };
    }
  };

  it('should return true for valid date within range', () => {
    const result = birthDateValidate(
      '2002-04-04',
      minDateOffset,
      maxDateOffset,
      mockDateUtils
    );

    expect(result).toBe(true);
  });

  it('should return error message for date outside range', () => {
    const resultTooYoung = birthDateValidate(
      '2010-01-02',
      minDateOffset,
      maxDateOffset,
      mockDateUtils
    );

    expect(resultTooYoung).toBe('dateSelect.error.dateAfterMaximalDate');

    const resultTooOld = birthDateValidate(
      '1920-01-02',
      minDateOffset,
      maxDateOffset,
      mockDateUtils
    );

    expect(resultTooOld).toBe('dateSelect.error.dateBeforeMinimalDate');
  });

  it('should return true for empty value', () => {
    const resultEmptyString = birthDateValidate(
      '' as unknown as string,
      minDateOffset,
      maxDateOffset,
      mockDateUtils
    );

    const resultNull = birthDateValidate(
      null as unknown as string,
      minDateOffset,
      maxDateOffset,
      mockDateUtils
    );

    const resultUndefined = birthDateValidate(
      undefined as unknown as string,
      minDateOffset,
      maxDateOffset,
      mockDateUtils
    );

    const resultEmptyArr = birthDateValidate(
      [] as unknown as string,
      minDateOffset,
      maxDateOffset,
      mockDateUtils
    );

    const resultEmptyObj = birthDateValidate(
      {} as unknown as string,
      minDateOffset,
      maxDateOffset,
      mockDateUtils
    );

    expect(resultEmptyString).toBe(true);
    expect(resultNull).toBe(true);
    expect(resultUndefined).toBe(true);
    expect(resultEmptyArr).toBe(true);
    expect(resultEmptyObj).toBe(true);
  });

  it('should return true when dependencies are not available', () => {
    const result = birthDateValidate(
      '2024-01-15',
      null as unknown as number,
      null as unknown as number,
      null as unknown as DateUtils
    );

    expect(result).toBe(true);
  });
});
