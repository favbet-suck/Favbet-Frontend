import { ICustomCategory } from '../../components/Casino/Lobby/types';
import { IGamesCategoryPrepared } from '../../types';

export interface IWidget {
  type: string;
  numberOfCategoriesBefore: number;
}

export type CategoriesWithWidgetsType =
  | IGamesCategoryPrepared
  | ICustomCategory
  | IWidget;

export const mergeCasinoCategoriesAndWidgets = (
  categories: (IGamesCategoryPrepared | ICustomCategory)[],
  widgets: IWidget[]
): CategoriesWithWidgetsType[] => {
  let categoryIndex = 0;
  const newCombinedArray: CategoriesWithWidgetsType[] = [];

  widgets?.forEach((widget) => {
    const { numberOfCategoriesBefore } = widget;
    newCombinedArray.push(
      ...categories.slice(
        categoryIndex,
        categoryIndex + numberOfCategoriesBefore
      )
    );
    newCombinedArray.push(widget);
    categoryIndex += numberOfCategoriesBefore;
  });

  newCombinedArray.push(...categories.slice(categoryIndex));
  return newCombinedArray;
};
