import { renderHook } from '@testing-library/react';
import { mergeCasinoCategoriesAndWidgets } from '@namespace/games';
import { CategoriesWithWidgetsType } from '@namespace/games/src/utils/mergeCasinoCategoriesAndWidgets';
import { useMergeCustomAndFeedCategories } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

jest.mock('@namespace/games', () => ({
  mergeCasinoCategoriesAndWidgets: jest.fn()
}));

describe('useMergeCustomAndFeedCategories', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return combined array correctly', () => {
    const categories = [
      { name: 'category1' },
      { name: 'category2' },
      { name: 'category3' }
    ];

    const widgets = [
      { type: 'widget1', numberOfCategoriesBefore: 1 },
      { type: 'widget2', numberOfCategoriesBefore: 0 },
      { type: 'widget3', numberOfCategoriesBefore: 2 }
    ];

    const expectedResult = [
      { name: 'category1' },
      { type: 'widget1', numberOfCategoriesBefore: 1 },
      { type: 'widget2', numberOfCategoriesBefore: 0 },
      { name: 'category2' },
      { name: 'category3' },
      { type: 'widget3', numberOfCategoriesBefore: 2 }
    ];

    jest
      .mocked(mergeCasinoCategoriesAndWidgets)
      .mockReturnValue(expectedResult as CategoriesWithWidgetsType[]);

    const { result } = renderHook(() =>
      // @ts-expect-error todo: fix data
      useMergeCustomAndFeedCategories(categories, widgets)
    );

    expect(result.current).toEqual(expectedResult);
  });

  it('should handle empty input arrays', () => {
    jest.mocked(mergeCasinoCategoriesAndWidgets).mockReturnValue([]);

    const { result } = renderHook(() =>
      useMergeCustomAndFeedCategories([], [])
    );

    expect(result.current).toEqual([]);
  });

  it('should handle widgets with numberOfCategoriesBefore greater than category count', () => {
    const categories = [
      { name: 'category1' },
      { name: 'category2' },
      { name: 'category3' }
    ];

    const widgets = [
      { type: 'widget1', numberOfCategoriesBefore: 5 },
      { type: 'widget2', numberOfCategoriesBefore: 6 },
      { type: 'widget3', numberOfCategoriesBefore: 3 }
    ];

    const expectedResult = [
      { name: 'category1' },
      { name: 'category2' },
      { name: 'category3' },
      { type: 'widget1', numberOfCategoriesBefore: 5 },
      { type: 'widget2', numberOfCategoriesBefore: 6 },
      { type: 'widget3', numberOfCategoriesBefore: 3 }
    ];

    jest
      .mocked(mergeCasinoCategoriesAndWidgets)
      .mockReturnValue(expectedResult as CategoriesWithWidgetsType[]);

    const { result } = renderHook(() =>
      // @ts-expect-error todo: fix data
      useMergeCustomAndFeedCategories(categories, widgets)
    );

    expect(result.current).toEqual(expectedResult);
  });
});
