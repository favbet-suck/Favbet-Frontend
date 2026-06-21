import type { MixedCategory } from '../../../../store/types';
import { getCategory } from './index';

const defaultValues = {
  isAllSports: false,
  isFavorites: false,
  category: { categoryId: 1 } as MixedCategory,
  prevCategory: { categoryId: 2 } as MixedCategory,
  onlyCategoryId: false
};

describe('libs/sports/useGetActualCyberSportCategory/getCategory', () => {
  it('should return empty array for "isAllSports" equals true', () => {
    const data = {
      ...defaultValues,
      isAllSports: true
    };
    const result = getCategory(data);

    expect(result).toStrictEqual([]);
  });

  it('should return empty array for "isFavorites" equals true', () => {
    const data = {
      ...defaultValues,
      isFavorites: true
    };
    const result = getCategory(data);

    expect(result).toStrictEqual([]);
  });

  it('should return empty array for "category" & "prevCategory" equals undefined', () => {
    const data = {
      ...defaultValues,
      category: undefined,
      prevCategory: undefined
    };
    const result = getCategory(data);

    expect(result).toStrictEqual([]);
  });

  it('should return array with one valid "category.categoryId" for "onlyCategoryId" equals true', () => {
    const data = {
      ...defaultValues,
      onlyCategoryId: true
    };
    const result = getCategory(data);

    expect(result).toStrictEqual([1]);
  });

  it('should return array without valid "category.categoryId" for "onlyCategoryId" equals true', () => {
    const data = {
      ...defaultValues,
      onlyCategoryId: true,
      category: undefined
    };
    const result = getCategory(data);

    expect(result).toStrictEqual([2]);
  });

  it('should return array with valid "category"', () => {
    const result = getCategory(defaultValues);
    expect(result).toStrictEqual([defaultValues.category]);
  });
});
