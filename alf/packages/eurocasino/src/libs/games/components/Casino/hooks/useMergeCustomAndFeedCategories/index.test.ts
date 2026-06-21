import { renderHook } from '@testing-library/react';
import { useMergeCustomAndFeedCategories } from './index';

describe('useMergeCustomAndFeedCategories', () => {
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

    const { result } = renderHook(() =>
      // @ts-expect-error todo: fix data
      useMergeCustomAndFeedCategories(categories, widgets)
    );

    expect(result.current).toEqual([
      { name: 'category1' },
      { type: 'widget1', numberOfCategoriesBefore: 1 },
      { type: 'widget2', numberOfCategoriesBefore: 0 },
      { name: 'category2' },
      { name: 'category3' },
      { type: 'widget3', numberOfCategoriesBefore: 2 }
    ]);
  });

  it('should handle empty input arrays', () => {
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

    const { result } = renderHook(() =>
      // @ts-expect-error todo: fix data
      useMergeCustomAndFeedCategories(categories, widgets)
    );

    expect(result.current).toEqual([
      { name: 'category1' },
      { name: 'category2' },
      { name: 'category3' },
      { type: 'widget1', numberOfCategoriesBefore: 5 },
      { type: 'widget2', numberOfCategoriesBefore: 6 },
      { type: 'widget3', numberOfCategoriesBefore: 3 }
    ]);
  });
});
