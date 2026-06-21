import { renderHook } from '@testing-library/react';
import { baseStateSelectors, mockPromotions } from '../../../mocks';
import * as usePromotionsStore from '../../store';
import { PromotionType } from '../../types';
import { selectHasTournaments, useHasTournaments } from './index';

describe('selectHasTournaments', () => {
  const selector = selectHasTournaments();

  it('should return true if tournaments array is not empty', () => {
    const state = { tournaments: mockPromotions };
    expect(selector(state)).toBe(true);
  });

  it('should return false if tournaments array is empty', () => {
    const state = { tournaments: [] };
    expect(selector(state)).toBe(false);
  });

  it('should return false if tournaments object has no length property', () => {
    const state = { tournaments: {} };
    expect(selector(state)).toBe(false);
  });

  it('should return false if tournaments is null', () => {
    const state = { tournaments: null as unknown as PromotionType[] };
    expect(selector(state)).toBe(false);
  });

  it('should return false if tournaments field is missing in state', () => {
    const state = {};
    expect(selector(state)).toBe(false);
  });
});

describe('useHasTournaments', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return true when tournaments exist', () => {
    jest
      .spyOn(usePromotionsStore, 'usePromotionsStore')
      .mockImplementation((selector) =>
        selector({ ...baseStateSelectors, tournaments: mockPromotions })
      );

    const { result } = renderHook(() => useHasTournaments());
    expect(result.current).toBe(true);
  });

  it('should return false when tournaments is empty', () => {
    jest
      .spyOn(usePromotionsStore, 'usePromotionsStore')
      .mockImplementation((selector) =>
        selector({ ...baseStateSelectors, promotions: [] })
      );

    const { result } = renderHook(() => useHasTournaments());
    expect(result.current).toBe(false);
  });

  it('should return false when tournaments is null', () => {
    jest
      .spyOn(usePromotionsStore, 'usePromotionsStore')
      .mockImplementation((selector) =>
        selector({
          ...baseStateSelectors,
          promotions: null as unknown as PromotionType[]
        })
      );

    const { result } = renderHook(() => useHasTournaments());
    expect(result.current).toBe(false);
  });
});
