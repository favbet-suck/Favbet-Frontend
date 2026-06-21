import { getTimeDuration } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    f: {
      getDateTime: jest.fn().mockReturnValueOnce({
        diffNow: jest.fn().mockReturnValueOnce({ minutes: 30, hours: 1 })
      })
    }
  })
}));

describe('getTimeDuration', () => {
  it('returns the correct time duration', () => {
    const value = '1990-01-01T10:00:00.000Z';
    const f = {
      getDateTime: jest.fn().mockReturnValueOnce({
        diffNow: jest.fn().mockReturnValueOnce({ minutes: 30, hours: 1 })
      })
    };

    const result = getTimeDuration(value, f);

    expect(f.getDateTime).toHaveBeenCalledWith({ date: value });
    expect(result).toEqual({ minutes: 30, hours: 1 });
  });
});
