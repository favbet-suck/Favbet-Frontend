import { renderHook } from '@testing-library/react';
import { useCyberSportGetPathParams } from '../useCyberSportGetPathParams';
import { useGetActualCyberSportCategory } from './index';
import { getCategory } from './utils';

jest.mock('../useCyberSportGetPathParams', () => ({
  useCyberSportGetPathParams: jest.fn()
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useState: jest.fn((initialState) => [initialState, jest.fn()]),
  useEffect: jest.fn((callback) => callback())
}));

jest.mock('./utils', () => ({
  getCategory: jest.fn()
}));

describe('useGetActualCyberSportCategory', () => {
  it('should return category based on the provided parameters when onlyCategoryId is false', () => {
    const mockCategory = { categoryId: 123 };

    (useCyberSportGetPathParams as jest.Mock).mockReturnValue({
      category: mockCategory,
      isAllSports: false,
      isFavorites: false
    });

    const mockGetCategoryResult = { some: 'result' };
    (getCategory as jest.Mock).mockReturnValue(mockGetCategoryResult);

    const { result } = renderHook(() =>
      useGetActualCyberSportCategory({ onlyCategoryId: false })
    );

    expect(result.current).toBe(mockGetCategoryResult);
    expect(getCategory).toHaveBeenCalledWith({
      onlyCategoryId: false,
      isAllSports: false,
      isFavorites: false,
      category: mockCategory,
      prevCategory: mockCategory
    });
  });

  it('should update prevCategory when category changes', () => {
    const mockCategory = { categoryId: 123 };
    const mockSetPrevCategoryId = jest.fn();

    (useCyberSportGetPathParams as jest.Mock).mockReturnValue({
      category: mockCategory,
      isAllSports: false,
      isFavorites: false
    });

    (getCategory as jest.Mock).mockReturnValue(null);

    (jest.requireMock('react').useState as jest.Mock).mockReturnValueOnce([
      false,
      jest.fn()
    ]);
    (jest.requireMock('react').useState as jest.Mock).mockReturnValueOnce([
      null,
      mockSetPrevCategoryId
    ]);

    renderHook(() => useGetActualCyberSportCategory({ onlyCategoryId: true }));

    expect(mockSetPrevCategoryId).toHaveBeenCalledWith(mockCategory);
  });

  it('should return correct category when isAllSports is true', () => {
    (useCyberSportGetPathParams as jest.Mock).mockReturnValue({
      category: null,
      isAllSports: true,
      isFavorites: false
    });

    const mockGetCategoryResult = { some: 'allSportsResult' };
    (getCategory as jest.Mock).mockReturnValue(mockGetCategoryResult);

    const { result } = renderHook(() =>
      useGetActualCyberSportCategory({ onlyCategoryId: false })
    );

    expect(result.current).toBe(mockGetCategoryResult);
    expect(getCategory).toHaveBeenCalledWith({
      onlyCategoryId: false,
      isAllSports: true,
      isFavorites: false,
      category: null,
      prevCategory: null
    });
  });
});
