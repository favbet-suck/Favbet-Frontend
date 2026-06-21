import { FFunction } from '@namespace/i18n';
import {
  jackpotWin,
  normalizedJackpotWin,
  translationsMocks
} from '../../../mocks';
import { mockFormatters } from '../../../mocks/dateFormatter';
import { normalizeJackpotWinBonusDetails } from './index';

describe('bonuses/normalizers/normalizeJackpotWinBonusDetails', () => {
  it('normalizeJackpotWinBonusDetails should return normalized bonus for correct render ', () => {
    const normalizedBonus = normalizeJackpotWinBonusDetails({
      bonusData: jackpotWin,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      gameName: 'Test game name',
      providerName: 'Test provider name'
    });

    expect(normalizedBonus).toStrictEqual(normalizedJackpotWin);
  });
});
