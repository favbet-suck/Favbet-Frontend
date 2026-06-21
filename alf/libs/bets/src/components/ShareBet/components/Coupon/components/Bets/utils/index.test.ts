import { DATE_FORMATS_TYPES } from '@namespace/i18n';
import { BetElement } from '../../../../../../../store';
import { getFormatedDate, getSummaryStats } from './index';

const mockFormatter = {
  localizeWeekDay: jest.fn(),
  fromMillis: jest.fn(),
  localizeMonth: jest.fn(),
  getFormat: jest.fn(),
  msToHoursAndMinutes: jest.fn(),
  localTimeIsActual: jest.fn(),
  getFormats: () => ({ ...DATE_FORMATS_TYPES })
};

describe('getSummaryStats: ', () => {
  it('should return the correct stats summary for a valid bets array', () => {
    const bets = [
      { carditemResult: 'win', eventId: 1 } as BetElement,
      { carditemResult: 'lose', eventId: 2 } as BetElement,
      { carditemResult: 'draw', eventId: 3 } as BetElement
    ];
    const t = (key: string) => `translation.${key}`;

    const result = getSummaryStats(bets, t);

    expect(result).toBe(
      '1 translation.bets.betsSport.status.win | 1 translation.bets.betsSport.status.lose | 1 translation.bets.betsSport.status.draw'
    );
  });

  it('should return an empty string when bets array is empty', () => {
    const bets: BetElement[] = [];
    const t = (key: string) => `translation.${key}`;

    const result = getSummaryStats(bets, t);

    expect(result).toBe('');
  });

  it('should count duplicate carditemResult values correctly', () => {
    const bets = [
      { carditemResult: 'win', eventId: 1 } as BetElement,
      { carditemResult: 'win', eventId: 2 } as BetElement,
      { carditemResult: 'lose', eventId: 3 } as BetElement
    ];
    const t = (key: string) => `translation.${key}`;

    const result = getSummaryStats(bets, t);

    expect(result).toBe(
      '2 translation.bets.betsSport.status.win | 1 translation.bets.betsSport.status.lose'
    );
  });

  it('should handle translation keys correctly using the t function', () => {
    const bets = [
      { carditemResult: 'win', eventId: 1 } as BetElement,
      { carditemResult: 'draw', eventId: 2 } as BetElement
    ];
    const t = jest.fn((key: string) => `mock-translation.${key}`);

    const result = getSummaryStats(bets, t);

    expect(t).toHaveBeenCalledWith('bets.betsSport.status.win');
    expect(t).toHaveBeenCalledWith('bets.betsSport.status.draw');
    expect(result).toBe(
      '1 mock-translation.bets.betsSport.status.win | 1 mock-translation.bets.betsSport.status.draw'
    );
  });

  it('should throw an error if the t function fails for any key', () => {
    const bets = [{ carditemResult: 'invalid', eventId: 1 } as BetElement];
    const t = jest.fn(() => {
      throw new Error('Translation error');
    });

    expect(() => getSummaryStats(bets, t)).toThrow('Translation error');
  });
});

describe('getFormatedDate: ', () => {
  it('should call method with correct value', () => {
    const mockDateTime = {
      toFormat: jest.fn().mockReturnValue('12-31-2023 | 11:59 PM')
    };
    const mockGetDateTime = jest.fn().mockReturnValue(mockDateTime);
    const value = 1704068340;

    getFormatedDate({
      value,
      f: {
        ...mockFormatter,
        getDateTime: mockGetDateTime
      }
    });

    expect(mockGetDateTime).toHaveBeenCalledWith({ date: value * 1000 });
  });

  it('should format the timestamp correctly with the provided formats', () => {
    const mockDateTime = {
      toFormat: jest.fn().mockReturnValue('12-31-2023 | 11:59 PM')
    };
    const mockGetDateTime = jest.fn().mockReturnValue(mockDateTime);
    const value = 1704068340;

    const result = getFormatedDate({
      value,
      f: {
        ...mockFormatter,
        getDateTime: mockGetDateTime
      }
    });

    expect(result).toBe('12-31-2023 | 11:59 PM');
  });
});
