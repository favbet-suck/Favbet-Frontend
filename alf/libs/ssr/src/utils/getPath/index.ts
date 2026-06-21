import { removeLangFromPathname } from '@namespace/helpers';
import { Url } from '../../types/types';

export const getPath = (url: Url) =>
  removeLangFromPathname(url).replace(/\/$/, '') as string;
