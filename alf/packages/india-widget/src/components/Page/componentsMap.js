import { COMPONENTS_TYPES } from '@namespace/cms';
import Header from '../Header';

export const pageComponentsMap = {
  [COMPONENTS_TYPES.HEADER]: Header,
  [COMPONENTS_TYPES.LOGO]: () => null
};
