import { renderHook } from '@testing-library/react';
import { useI18n } from '@namespace/i18n';
import { useGetInHouseJackpotDateFormatter } from '.';

const mockGetFormats = jest.fn();
const mockGetDateTime = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();

  mockGetFormats.mockReturnValue({
    IN_HOUSE_JACKPOT_DATE_FORMAT: 'dd.MM.yyyy HH:mm'
  });

  mockGetDateTime.mockImplementation(({ date }) => ({
    toFormat: (format: string) => `[${date}] formatted as ${format}`
  }));

  (useI18n as jest.Mock).mockReturnValue({
    f: {
      getFormats: mockGetFormats,
      getDateTime: mockGetDateTime
    }
  });
});

describe('useGetInHouseJackpotDateFormatter', () => {
  it('formats date using IN_HOUSE_JACKPOT_DATE_FORMAT', () => {
    const { result } = renderHook(() => useGetInHouseJackpotDateFormatter());

    const formatted = result.current({
      date: '2022-08-05 08:27:07',
      timezone: '+00:00'
    });

    expect(formatted).toBe(
      '[2022-08-05T08:27:07+00:00] formatted as dd.MM.yyyy HH:mm'
    );
  });

  it('replaces space with T in the date string', () => {
    const { result } = renderHook(() => useGetInHouseJackpotDateFormatter());

    const formatted = result.current({
      date: '2023-01-01 10:00:00',
      timezone: '+03:00'
    });

    expect(formatted).toContain('2023-01-01T10:00:00+03:00');
  });

  it('uses correct format from getFormats()', () => {
    mockGetFormats.mockReturnValue({
      IN_HOUSE_JACKPOT_DATE_FORMAT: 'yyyy/MM/dd'
    });

    mockGetDateTime.mockImplementation(({ date }) => ({
      toFormat: (format: string) => `Mocked(${date}) as ${format}`
    }));

    const { result } = renderHook(() => useGetInHouseJackpotDateFormatter());

    const formatted = result.current({
      date: '2023-01-01 12:00:00',
      timezone: '+00:00'
    });

    expect(formatted).toBe('Mocked(2023-01-01T12:00:00+00:00) as yyyy/MM/dd');
    expect(mockGetFormats).toHaveBeenCalledTimes(1);
  });
});
