import { jackpotWinsStates } from '@namespace/bonuses';
import { getGamesByLaunchIds, getJackpotWins } from '../hooks/api';
import { JackpotsType, JackpotWin } from '../types';
import { getInHouseJackpotsOrder } from '../utils';
import { inHouseJackpotsActions } from './actions';
import {
  calcTotalInHouseJackpot,
  formatInHouseJackpotWinnersGames,
  formatJackpots
} from './normalize';
import { useInHouseJackpotsStore } from './store';

const {
  SET_IN_HOUSE_JACKPOT_WIN,
  SET_IN_HOUSE_JACKPOTS,
  FETCH_IN_HOUSE_JACKPOT_WINNERS_GAMES,
  FETCH_IN_HOUSE_JACKPOT_WINS
} = inHouseJackpotsActions;

jest.mock('@namespace/bonuses', () => ({
  bonusesActions: {},
  jackpotWinsStates: { AVAILABLE: 'available' }
}));

jest.mock('./normalize', () => ({
  formatJackpots: jest.fn(),
  calcTotalInHouseJackpot: jest.fn(),
  formatInHouseJackpotWinnersGames: jest.fn()
}));

jest.mock('../utils', () => ({
  getInHouseJackpotsOrder: jest.fn()
}));

jest.mock('../hooks/api', () => ({
  getGamesByLaunchIds: jest.fn(),
  getJackpotWins: jest.fn()
}));

describe('in-house-jackpots/actions', () => {
  it('should set jackpotWin state when SET_IN_HOUSE_JACKPOT_WIN is called', () => {
    const mockJackpotWin = {
      jackpotId: 'jackpot123',
      userAmount: 1000,
      userCurrency: 'UAH',
      gameId: 'jackpot123'
    };

    SET_IN_HOUSE_JACKPOT_WIN(mockJackpotWin as unknown as JackpotWin);

    const { jackpotWin } = useInHouseJackpotsStore.getState();
    expect(jackpotWin).toEqual(mockJackpotWin);
  });

  it('should set jackpots, ids and totalJackpot states when SET_IN_HOUSE_JACKPOTS is called', () => {
    const mockJackpots = {
      major: {
        activationAmount: 26
      },
      mega: {
        activationAmount: 25
      },
      mini: {
        activationAmount: 25
      },
      minor: {
        activationAmount: 25
      }
    };
    const mockUserCurrency = 'UAH';

    const mockFormattedJackpots = {
      major: {
        activationAmount: 25,
        convertedAmount: 400
      },
      mega: {
        activationAmount: 25,
        convertedAmount: 400
      },
      mini: {
        activationAmount: 25,
        convertedAmount: 400
      },
      minor: {
        activationAmount: 25,
        convertedAmount: 400
      }
    };

    const mockIds = ['jackpot1', 'jackpot2'];
    const mockTotalJackpot = 300;

    (formatJackpots as jest.Mock).mockReturnValue(mockFormattedJackpots);
    (getInHouseJackpotsOrder as jest.Mock).mockReturnValue(mockIds);
    (calcTotalInHouseJackpot as jest.Mock).mockReturnValue(mockTotalJackpot);

    SET_IN_HOUSE_JACKPOTS(
      mockJackpots as unknown as JackpotsType,
      mockUserCurrency
    );

    const { jackpots, ids, totalJackpot } = useInHouseJackpotsStore.getState();

    expect(jackpots).toEqual(mockFormattedJackpots);
    expect(ids).toEqual(mockIds);
    expect(totalJackpot).toBe(mockTotalJackpot);

    expect(formatJackpots).toHaveBeenCalledWith(mockJackpots, mockUserCurrency);
    expect(getInHouseJackpotsOrder).toHaveBeenCalledWith(mockJackpots);
    expect(calcTotalInHouseJackpot).toHaveBeenCalledWith(mockFormattedJackpots);
  });

  it('should fetch and set games state when FETCH_IN_HOUSE_JACKPOT_WINNERS_GAMES is called', async () => {
    const mockFetchGames = [
      {
        gameId: '1',
        providerId: '1',
        gameName: 'game1',
        supportDemo: true,
        launchGameId: 333
      },
      {
        gameId: '2',
        providerId: '2',
        gameName: 'game2',
        supportDemo: true,
        launchGameId: 444
      }
    ];

    const mockFormattedGames = {
      333: {
        gameId: '1',
        providerId: '1',
        gameName: 'game1',
        hasDemoSupport: true
      },
      444: {
        gameId: '2',
        providerId: '2',
        gameName: 'game2',
        hasDemoSupport: true
      }
    };

    const mockLaunchIds = ['launchId1', 'launchId2'];

    (getGamesByLaunchIds as jest.Mock).mockReturnValue(mockFetchGames);
    (formatInHouseJackpotWinnersGames as jest.Mock).mockReturnValue(
      mockFormattedGames
    );

    await FETCH_IN_HOUSE_JACKPOT_WINNERS_GAMES(mockLaunchIds, {
      lang: 'en',
      platform: 'desktop',
      feedName: 'main_casino_feed'
    });

    const { games } = useInHouseJackpotsStore.getState();

    expect(games).toEqual(mockFormattedGames);

    expect(getGamesByLaunchIds).toHaveBeenCalledWith(mockLaunchIds);
    expect(formatInHouseJackpotWinnersGames).toHaveBeenCalledWith(
      mockFetchGames
    );
  });
  it('should throw an error if FETCH_IN_HOUSE_JACKPOT_WINNERS_GAMES fails', async () => {
    (getGamesByLaunchIds as jest.Mock).mockRejectedValue(
      new Error('API Error')
    );

    await expect(
      FETCH_IN_HOUSE_JACKPOT_WINNERS_GAMES(['invalidGame'], {
        lang: 'en',
        platform: 'desktop',
        feedName: 'main_casino_feed'
      })
    ).rejects.toThrow('API Error');

    expect(getGamesByLaunchIds).toHaveBeenCalledWith(['invalidGame']);
  });

  it('should fetch and set jackpotWin state if FETCH_IN_HOUSE_JACKPOT_WINS is called and status success', async () => {
    const mockJackpotWinsData = [
      {
        amount: '10000000',
        currency: 'UAH',
        id: 'jackpot1'
      },
      {
        amount: '300',
        currency: 'UAH',
        id: 'jackpot2'
      }
    ];

    (getJackpotWins as jest.Mock).mockResolvedValue({
      status: 'success',
      data: {
        items: mockJackpotWinsData
      }
    });

    await FETCH_IN_HOUSE_JACKPOT_WINS();

    const { jackpotWin } = useInHouseJackpotsStore.getState();

    expect(jackpotWin).toEqual({
      ...mockJackpotWinsData[0],
      jackpotId: 'jackpot1'
    });

    expect(getJackpotWins).toHaveBeenCalledWith({
      statuses: [jackpotWinsStates.AVAILABLE]
    });
  });

  it('should not update jackpotWin if status is not success', async () => {
    (getJackpotWins as jest.Mock).mockResolvedValue({
      status: 'not_success',
      data: {
        items: []
      }
    });

    await FETCH_IN_HOUSE_JACKPOT_WINS();

    const { jackpotWin } = useInHouseJackpotsStore.getState();

    expect(jackpotWin).toBeNull();
  });

  it('should throw an error if FETCH_IN_HOUSE_JACKPOT_WINS fails', async () => {
    (getJackpotWins as jest.Mock).mockRejectedValue(new Error('API Error'));
    await expect(FETCH_IN_HOUSE_JACKPOT_WINS()).rejects.toThrow('API Error');
  });
});
