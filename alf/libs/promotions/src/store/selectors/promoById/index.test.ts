import { renderHook } from '@testing-library/react';
import { baseStateSelectors, mockPromotions } from '../../../mocks';
import * as usePromotionsSelector from '../../store';
import { PromotionsState } from '../../types';
import { selectPromoById, usePromoById } from './index';

const promoId = 'promo1';
const missingPromoId = 'not-found';
const targetPromo = mockPromotions.find((p) => p.promoId === promoId)!;

describe('selectPromoById', () => {
  const state = {
    ...baseStateSelectors,
    promotions: mockPromotions
  };

  it('should return the correct promo when promoId exists', () => {
    const selector = selectPromoById(promoId);
    const result = selector(state);
    expect(result).toEqual(targetPromo);
  });

  it('should return undefined when promoId does not exist', () => {
    const selector = selectPromoById(missingPromoId);
    const result = selector(baseStateSelectors);
    expect(result).toBeUndefined();
  });

  it('should return undefined when promotions array is empty', () => {
    const selector = selectPromoById(promoId);
    const emptyState = {
      ...baseStateSelectors,
      promotions: []
    };
    const result = selector(emptyState);
    expect(result).toBeUndefined();
  });
});

describe('usePromoById', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return promo when promoId is found', () => {
    jest
      .spyOn(usePromotionsSelector, 'usePromotionsSelector')
      .mockImplementation((selectorCreator, args: unknown[] = []) => {
        const selector = selectorCreator(...args);
        return selector({ promotions: mockPromotions } as PromotionsState);
      });

    const { result } = renderHook(() => usePromoById(promoId));
    expect(result.current).toEqual(targetPromo);
  });

  it('should return undefined when promoId is not found', () => {
    jest
      .spyOn(usePromotionsSelector, 'usePromotionsSelector')
      .mockImplementation((selectorCreator, args: unknown[] = []) => {
        const selector = selectorCreator(...args);
        return selector({ promotions: mockPromotions } as PromotionsState);
      });

    const { result } = renderHook(() => usePromoById(missingPromoId));
    expect(result.current).toBeUndefined();
  });
});
