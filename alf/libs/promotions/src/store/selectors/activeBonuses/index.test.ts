import { renderHook } from '@testing-library/react';
import { PROMOTION_ITEM_TYPES } from '../../../constants';
import { baseStateSelectors, mockBonuses } from '../../../mocks';
import checkIsActivePromo from '../../../utils/checkIsActivePromo';
import * as usePromotionsSelector from '../../store';
import { PromotionsState } from '../../types';
import { selectActiveBonuses, useGetActiveBonuses } from './index';

jest.mock('../../../utils/checkIsActivePromo', () => ({
  __esModule: true,
  default: jest.fn()
}));

describe('useGetActiveBonuses', () => {
  beforeEach(() => {
    (checkIsActivePromo as jest.Mock).mockReturnValue(true);

    jest
      .spyOn(usePromotionsSelector, 'usePromotionsSelector')
      .mockReturnValue([mockBonuses[0]]);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return active bonuses from mocked selector', () => {
    const { result } = renderHook(() => useGetActiveBonuses());

    expect(result.current).toHaveLength(1);
    expect(result.current[0].promoId).toBe('bonus1');
  });
});

describe('selectActiveBonuses', () => {
  beforeEach(() => {
    (checkIsActivePromo as jest.Mock).mockReturnValue(true);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return only active bonuses matching all conditions', () => {
    const state = {
      ...baseStateSelectors,
      promotions: mockBonuses
    };

    const selector = selectActiveBonuses();
    const result = selector(state);

    expect(result).toHaveLength(1);
    expect(result[0].promoId).toBe('bonus1');
  });

  it('should exclude items with type !== BONUS', () => {
    const noBonus = {
      ...mockBonuses[0],
      promoId: 'not-bonus-1',
      type: PROMOTION_ITEM_TYPES.PROMOTION
    };

    const state = {
      ...baseStateSelectors,
      promotions: [...mockBonuses, noBonus]
    };

    const selector = selectActiveBonuses();
    const result = selector(state);

    expect(result).toHaveLength(1);
    expect(result[0].promoId).toBe('bonus1');
    expect(result.find((p) => p.promoId === 'not-bonus-1')).toBeUndefined();
  });

  it('should exclude bonuses with empty bonusTemplateId', () => {
    const state = {
      ...baseStateSelectors,
      promotions: mockBonuses
    };

    const selector = selectActiveBonuses();
    const result = selector(state);

    expect(result).toHaveLength(1);
    expect(result[0].promoId).toBe('bonus1');
    expect(result.find((p) => p.promoId === 'bonus3')).toBeUndefined();
  });

  it('should exclude bonuses with enabled === false', () => {
    const state = {
      ...baseStateSelectors,
      promotions: mockBonuses
    };

    const selector = selectActiveBonuses();
    const result = selector(state);

    expect(result).toHaveLength(1);
    expect(result[0].promoId).toBe('bonus1');
    expect(result.find((p) => p.promoId === 'bonus2')).toBeUndefined();
  });

  it('should exclude bonuses when checkIsActivePromo returns false', () => {
    (checkIsActivePromo as jest.Mock).mockReturnValue(false);

    const state = {
      ...baseStateSelectors,
      promotions: mockBonuses
    };

    const selector = selectActiveBonuses();
    const result = selector(state);

    expect(result).toHaveLength(0);
  });

  it('should return empty array if state.promotions is null', () => {
    const state = {
      ...baseStateSelectors,
      promotions: null
    } as unknown as PromotionsState;

    const selector = selectActiveBonuses();
    const result = selector(state);

    expect(result).toEqual([]);
  });

  it('should remove duplicates if same object appears more than once', () => {
    const duplicatedBonus = mockBonuses[0];

    const state = {
      ...baseStateSelectors,
      promotions: [duplicatedBonus, duplicatedBonus]
    };

    const selector = selectActiveBonuses();
    const result = selector(state);

    expect(result).toHaveLength(1);
    expect(result[0].promoId).toBe('bonus1');
  });
});
