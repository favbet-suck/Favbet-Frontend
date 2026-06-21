import { useMemo } from 'react';
import type { IGamesCategoryPrepared } from '../../../types';
import {
  type IWidget,
  mergeCasinoCategoriesAndWidgets
} from '../../../utils/mergeCasinoCategoriesAndWidgets';

export const useMergeCategoriesAndWidgets = (
  categories: IGamesCategoryPrepared[],
  preparedWidgets: IWidget[]
) => {
  return useMemo(
    () => mergeCasinoCategoriesAndWidgets(categories, preparedWidgets),
    [categories, preparedWidgets]
  );
};
