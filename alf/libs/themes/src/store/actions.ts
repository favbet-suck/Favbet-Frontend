import { type BaseStore, makeActions } from '@namespace/helpers-store';
import { useThemesStore } from './store';
import { ColorScheme, ThemeConfig } from './types';

export const actionsCreator = ({ setState }: BaseStore<ThemeConfig>) => {
  return {
    SET_COLOR_SCHEME: (colorScheme: ColorScheme) => {
      setState((prevState) => ({
        ...prevState,
        colorScheme: {
          ...prevState.colorScheme,
          ...colorScheme
        }
      }));
    }
  };
};

export const themesStoreActions = makeActions(actionsCreator, useThemesStore);
