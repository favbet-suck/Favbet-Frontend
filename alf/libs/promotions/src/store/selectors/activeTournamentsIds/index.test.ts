import { renderHook } from '@testing-library/react';
import { PROMOTION_ITEM_TYPES } from '../../../constants';
import { baseStateSelectors, mockPromotions } from '../../../mocks';
import checkIsActivePromo from '../../../utils/checkIsActivePromo';
import * as usePromotionsSelector from '../../store';
import {
  selectActiveTournamentsIds,
  useGetActiveTournamentsIds
} from './index';

jest.mock('../../../utils/checkIsActivePromo', () => ({
  __esModule: true,
  default: jest.fn()
}));

describe('selectActiveTournamentsIds', () => {
  beforeEach(() => {
    (checkIsActivePromo as jest.Mock).mockReturnValue(true);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return only active tournament ids matching all conditions', () => {
    const selector = selectActiveTournamentsIds();
    const result = selector({
      ...baseStateSelectors,
      promotions: mockPromotions
    });
    expect(result).toEqual([101]);
  });

  it('should exclude items with type !== TOURNAMENT', () => {
    const nonTournament = {
      ...mockPromotions[4],
      tournamentId: 100,
      type: PROMOTION_ITEM_TYPES.PROMOTION
    };

    const selector = selectActiveTournamentsIds();
    const result = selector({
      ...baseStateSelectors,
      promotions: [...mockPromotions, nonTournament]
    });

    expect(result).toEqual([101]);
    expect(result.includes(100)).toBe(false);
  });

  it('should exclude tournaments with null or invalid tournamentId', () => {
    const invalid = {
      ...mockPromotions[4],
      tournamentId: ''
    };

    const selector = selectActiveTournamentsIds();
    const result = selector({
      ...baseStateSelectors,
      promotions: [...mockPromotions, invalid]
    });

    expect(result).toEqual([101]);
  });

  it('should exclude tournaments with enabled === false', () => {
    const disabled = {
      ...mockPromotions[4],
      tournamentId: 100,
      enabled: false
    };

    const selector = selectActiveTournamentsIds();
    const result = selector({
      ...baseStateSelectors,
      promotions: [...mockPromotions, disabled]
    });

    expect(result.includes(100)).toBe(false);
  });

  it('should exclude tournaments when checkIsActivePromo returns false', () => {
    (checkIsActivePromo as jest.Mock).mockReturnValue(false);
    const selector = selectActiveTournamentsIds();
    const result = selector({
      ...baseStateSelectors,
      promotions: mockPromotions
    });
    expect(result).toEqual([]);
  });

  it('should remove duplicates if same tournamentId appears more than once', () => {
    const duplicate = {
      ...mockPromotions[4],
      tournamentId: '101'
    };

    const selector = selectActiveTournamentsIds();
    const result = selector({
      ...baseStateSelectors,
      promotions: [duplicate, duplicate]
    });
    expect(result).toEqual([101]);
  });
});

describe('useGetActiveTournamentsIds', () => {
  beforeEach(() => {
    (checkIsActivePromo as jest.Mock).mockReturnValue(true);
    jest
      .spyOn(usePromotionsSelector, 'usePromotionsSelector')
      .mockReturnValue([101]);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return active tournament ids from mocked selector', () => {
    const { result } = renderHook(() => useGetActiveTournamentsIds());
    expect(result.current).toEqual([101]);
  });
});
