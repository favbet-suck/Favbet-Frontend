import { renderHook } from '@testing-library/react';
import { baseStateSelectors, mockPromotions } from '../../../mocks';
import * as usePromotionsStore from '../../store';
import { PromotionType } from '../../types';
import { selectHasPromotions, useHasPromotions } from './index';

describe('selectHasPromotions', () => {
  const selector = selectHasPromotions();

  it('should return true if promotions array is not empty', () => {
    const state = { promotions: mockPromotions };
    expect(selector(state)).toBe(true);
  });

  it('should return false if promotions array is empty', () => {
    const state = { promotions: [] };
    expect(selector(state)).toBe(false);
  });

  it('should return false if promotions object has no length property', () => {
    const state = { promotions: {} };
    expect(selector(state)).toBe(false);
  });

  it('should return false if promotions is null', () => {
    const state = { promotions: null as unknown as PromotionType[] };
    expect(selector(state)).toBe(false);
  });

  it('should return false if promotions field is missing in state', () => {
    const state = {};
    expect(selector(state)).toBe(false);
  });
});

describe('useHasPromotions', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return true when promotions exist', () => {
    jest
      .spyOn(usePromotionsStore, 'usePromotionsStore')
      .mockImplementation((selector) =>
        selector({ ...baseStateSelectors, promotions: mockPromotions })
      );

    const { result } = renderHook(() => useHasPromotions());
    expect(result.current).toBe(true);
  });

  it('should return false when promotions is empty', () => {
    jest
      .spyOn(usePromotionsStore, 'usePromotionsStore')
      .mockImplementation((selector) =>
        selector({ ...baseStateSelectors, promotions: [] })
      );

    const { result } = renderHook(() => useHasPromotions());
    expect(result.current).toBe(false);
  });

  it('should return false when promotions is null', () => {
    jest
      .spyOn(usePromotionsStore, 'usePromotionsStore')
      .mockImplementation((selector) =>
        selector({
          ...baseStateSelectors,
          promotions: null as unknown as PromotionType[]
        })
      );

    const { result } = renderHook(() => useHasPromotions());
    expect(result.current).toBe(false);
  });
});
