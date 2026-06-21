import { propOr } from 'ramda';
import { useBottomNavigationMenuStore } from '../store';

const selectNavMenuVisible = () => propOr([], 'navMenuVisible');

export const useIsNavMenuVisible = (): boolean => {
  return useBottomNavigationMenuStore<boolean>(selectNavMenuVisible());
};
