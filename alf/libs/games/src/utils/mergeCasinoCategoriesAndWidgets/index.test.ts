import { IGamesCategoryPrepared } from '../../types';
import { IWidget, mergeCasinoCategoriesAndWidgets } from '.';

describe('mergeCasinoCategoriesAndWidgets', () => {
  it('should correctly merge categories and widgets when there are enough categories', () => {
    const categories = [
      { title: 'category1' },
      { title: 'category2' },
      { title: 'category3' }
    ];

    const widgets: IWidget[] = [
      { type: 'widget1', numberOfCategoriesBefore: 1 },
      { type: 'widget2', numberOfCategoriesBefore: 2 }
    ];

    const result = mergeCasinoCategoriesAndWidgets(
      categories as unknown as IGamesCategoryPrepared[],
      widgets
    );

    expect(result).toEqual([
      { title: 'category1' },
      { type: 'widget1', numberOfCategoriesBefore: 1 },
      { title: 'category2' },
      { title: 'category3' },
      { type: 'widget2', numberOfCategoriesBefore: 2 }
    ]);
  });
  it('should return only categories when no widgets are provided', () => {
    const categories = [
      { title: 'category1' },
      { title: 'category2' },
      { title: 'category3' }
    ];

    const widgets: IWidget[] = [];

    const result = mergeCasinoCategoriesAndWidgets(
      categories as unknown as IGamesCategoryPrepared[],
      widgets
    );

    expect(result).toEqual([
      { title: 'category1' },
      { title: 'category2' },
      { title: 'category3' }
    ]);
  });
  it('should handle empty categories and widgets arrays', () => {
    const result = mergeCasinoCategoriesAndWidgets([], []);
    expect(result).toEqual([]);
  });
  it('should handle cases where the numberOfCategoriesBefore exceeds the available categories', () => {
    const categories = [{ title: 'category1' }, { title: 'category2' }];

    const widgets: IWidget[] = [
      { type: 'widget1', numberOfCategoriesBefore: 5 }
    ];

    const result = mergeCasinoCategoriesAndWidgets(
      categories as unknown as IGamesCategoryPrepared[],
      widgets
    );

    expect(result).toEqual([
      { title: 'category1' },
      { title: 'category2' },
      { type: 'widget1', numberOfCategoriesBefore: 5 }
    ]);
  });
});
