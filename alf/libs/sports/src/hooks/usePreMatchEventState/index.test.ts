import { renderHook } from '@testing-library/react';
import { useI18n } from '@namespace/i18n';
import { useEventField } from '../../store';
import { usePreMatchEventState } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('../../store', () => ({
  useEventField: jest.fn()
}));

const mockGetFormats = jest.fn();
const mockGetDateTime = jest.fn();

(useI18n as jest.Mock).mockReturnValue({
  f: {
    getFormats: mockGetFormats,
    getDateTime: mockGetDateTime
  }
});

describe('usePreMatchEventState', () => {
  it('should return empty strings when eventDt is undefined', () => {
    (useEventField as jest.Mock).mockReturnValue(undefined);

    const { result } = renderHook(() => usePreMatchEventState(1));

    expect(result.current.eventDate).toBe('');
    expect(result.current.eventTime).toBe('');
  });

  it('should return formatted event date and time with timezone', () => {
    const eventDt = 1699999999;
    const mockFormatTypes = {
      EVENTS_LINE_DATE: 'yyyy-MM-dd',
      EVENTS_LINE_TIME: 'HH:mm'
    };
    (useEventField as jest.Mock).mockReturnValue(eventDt);
    mockGetFormats.mockReturnValue(mockFormatTypes);
    mockGetDateTime.mockImplementation(() => ({
      toFormat: (format: string) => {
        if (format === mockFormatTypes.EVENTS_LINE_DATE) {
          return '2023-11-15';
        }
        if (format === mockFormatTypes.EVENTS_LINE_TIME) {
          return '14:00';
        }
        return '';
      }
    }));

    const { result } = renderHook(() => usePreMatchEventState(1, true));

    expect(result.current.eventDate).toBe('2023-11-15');
    expect(result.current.eventTime).toBe('14:00');
  });

  it('should return formatted event date and time without timezone when isWithTZ is false', () => {
    const eventDt = 1699999999;
    const mockFormatTypes = {
      EVENTS_LINE_DATE: 'yyyy-MM-dd',
      EVENTS_LINE_TIME: 'HH:mm'
    };
    (useEventField as jest.Mock).mockReturnValue(eventDt);
    mockGetFormats.mockReturnValue(mockFormatTypes);
    mockGetDateTime.mockImplementation(({ withTZ }) => ({
      toFormat: (format: string) => {
        if (withTZ === false && format === mockFormatTypes.EVENTS_LINE_DATE) {
          return '2023-11-15';
        }
        if (withTZ === false && format === mockFormatTypes.EVENTS_LINE_TIME) {
          return '14:00';
        }
        return '';
      }
    }));

    const { result } = renderHook(() => usePreMatchEventState(1, false));

    expect(result.current.eventDate).toBe('2023-11-15');
    expect(result.current.eventTime).toBe('14:00');
  });
});
