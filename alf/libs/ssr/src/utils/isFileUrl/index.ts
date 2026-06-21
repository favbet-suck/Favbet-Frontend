import { Url } from '../../types/types';

export const isFileUrl = (url: Url): boolean => {
  const r = new RegExp(
    /^.*\.(jpg|json|ico|html|svg|js|css|png|webp)\??u?r?l?$/
  );

  return r.test(url);
};
