import { COMPONENTS_TYPES } from '@namespace/cms';
import Header from '../Header';
import Language from '../Header/components/Language';

export const pageComponentsMap = {
  [COMPONENTS_TYPES.HEADER]: Header,
  [COMPONENTS_TYPES.LANGUAGE]: Language,
  [COMPONENTS_TYPES.LOGO]: () => null
};
