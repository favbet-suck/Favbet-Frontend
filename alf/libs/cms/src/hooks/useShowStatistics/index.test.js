import { useOtherSettings } from '../../storeSettings';
import { useShowStatistics } from './index';

jest.mock('../../storeSettings', () => ({
  useOtherSettings: jest.fn()
}));

const eventStatUrl = 'https://example.com/stats';

describe('useShowStatistics', () => {
  beforeEach(() => {
    useOtherSettings.mockClear();
  });

  it('should return FALSE when isShowStatUrl is false', () => {
    useOtherSettings.mockReturnValueOnce({
      sports: {
        isShowStatUrl: false
      }
    });
    expect(useShowStatistics(eventStatUrl)).toBe(false);
  });

  it('should return TRUE when notAllowedStatistics is empty', () => {
    useOtherSettings.mockReturnValueOnce({
      sports: {
        notAllowedStatistics: [],
        isShowStatUrl: true
      }
    });
    expect(useShowStatistics(eventStatUrl)).toBe(true);
  });

  // Add more test cases as needed
  it('should return FALSE when notAllowedStatistics is match with event stat url', () => {
    useOtherSettings.mockReturnValueOnce({
      sports: {
        notAllowedStatistics: ['stats1', 'stats2'],
        isShowStatUrl: true
      }
    });
    const eventStatCustomUrl = 'https://example.com/stats1';
    expect(useShowStatistics(eventStatCustomUrl)).toBe(false);
  });

  it('should return FALSE when notAllowedStatistics is match with event stat url', () => {
    useOtherSettings.mockReturnValueOnce({
      sports: {
        notAllowedStatistics: ['stats1', 'stats2'],
        isShowStatUrl: true
      }
    });
    const eventStatCustomUrl = 'https://example.com/stats2';
    expect(useShowStatistics(eventStatCustomUrl)).toBe(false);
  });

  it('should return FALSE when event stat url is empty', () => {
    useOtherSettings.mockReturnValueOnce({
      sports: {
        notAllowedStatistics: ['stats1', 'stats2'],
        isShowStatUrl: true
      }
    });
    const eventStatCustomUrl = '';
    expect(useShowStatistics(eventStatCustomUrl)).toBe(false);
  });

  it('should return FALSE when notAllowedStatistics is match with event stat url', () => {
    useOtherSettings.mockReturnValueOnce({
      sports: {
        notAllowedStatistics: ['partner1'],
        isShowStatUrl: true
      }
    });
    const eventStatCustomUrl = 'https://partner1.com/stats';
    expect(useShowStatistics(eventStatCustomUrl)).toBe(false);
  });

  it('should return FALSE when notAllowedStatistics is match with event stat url for whole link', () => {
    useOtherSettings.mockReturnValueOnce({
      sports: {
        notAllowedStatistics: ['https://partner1.com/stats'],
        isShowStatUrl: true
      }
    });
    const eventStatCustomUrl = 'https://partner1.com/stats';
    expect(useShowStatistics(eventStatCustomUrl)).toBe(false);
  });
});
