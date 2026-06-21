import { renderHook } from '@testing-library/react';
import { useGetGameByLaunchGameId } from '@namespace/games/src/jackpotsStore/selectors/gameByLaunchGameId';
import { useI18n } from '@namespace/i18n';
import { jackpotWin, normalizedJackpotWin } from '../../../mocks';
import { normalizeJackpotWinBonusDetails } from '../../normalizers';
import { useBonusesStore } from '../../store';
import { useJackpotWinBonus } from './index';

jest.mock(
  '@namespace/games/src/jackpotsStore/selectors/gameByLaunchGameId',
  () => ({
    useGetGameByLaunchGameId: jest.fn().mockReturnValue({
      gameName: 'Test game name',
      providerName: 'Test provider name'
    })
  })
);

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn(),
    f: jest.fn()
  })
}));

jest.mock('../../normalizers', () => ({
  normalizeJackpotWinBonusDetails: jest.fn()
}));

const gameId = 'gameId';

describe('bonuses/selectors/jackpotWinBonus', () => {
  it(`useJackpotWinBonus returns normalized jackpot win bonus
   from the jackpots bonuses list in store by bonusId`, () => {
    (normalizeJackpotWinBonusDetails as jest.Mock).mockReturnValue(
      normalizedJackpotWin
    );
    useBonusesStore.setState({
      jackpotsWinsBonuses: [jackpotWin]
    });

    const expectedJackpotId = 5740;
    const { result } = renderHook(() => useJackpotWinBonus(expectedJackpotId));

    expect(result.current).toStrictEqual(normalizedJackpotWin);
    expect(normalizeJackpotWinBonusDetails).toHaveBeenCalledWith({
      bonusData: jackpotWin,
      f: useI18n().f,
      t: useI18n().t,
      gameName: useGetGameByLaunchGameId(gameId).gameName,
      providerName: useGetGameByLaunchGameId(gameId).providerName
    });
  });
});
