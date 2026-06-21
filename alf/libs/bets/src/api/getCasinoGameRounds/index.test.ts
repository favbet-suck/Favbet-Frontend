import { post } from '@namespace/helpers';
import { getCasinoGameRounds } from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  post: jest.fn((_, value) => Promise.resolve({ data: { bets: value } }))
}));

jest.mock('@namespace/common', () => ({
  FILTER_ALL_VALUE: 'all'
}));

describe('libs/bets/src/api/getCasinoGameRounds', () => {
  it('should call "post" with valid params', () => {
    const GAME_ID = 'random-game-id';
    const CATEGORY_ID = 'random-category-id';
    const PAGE = 1;
    const LIMIT = 20;
    const timestamp = Date.now();

    const data = {
      startDate: timestamp,
      endDate: timestamp,
      gameId: GAME_ID,
      categoryId: CATEGORY_ID,
      page: PAGE,
      limit: LIMIT
    };

    getCasinoGameRounds(data);
    const expectedEndpoint =
      '/service/transaction-history/transaction-history/v3/reports/get-game-rounds-by-date';
    const expectedParams = {
      internal_game_id: GAME_ID,
      created_to: timestamp,
      page_size: LIMIT,
      page_number: PAGE,
      created_from: timestamp,
      category_id: CATEGORY_ID
    };

    expect(post).toHaveBeenCalledWith(expectedEndpoint, expectedParams);
  });
});
