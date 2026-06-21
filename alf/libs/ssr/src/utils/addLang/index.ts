import { LANG_PATTERN } from '@namespace/i18n/src/constants';
import { Language, Url } from '../../types/types';

export const addLang = (url: Url): ((lang: Language) => Url) => {
  const match = url.match(LANG_PATTERN);
  let pathname = url;

  return (lang: Language): Url => {
    if (match) {
      if (match[1] === lang) {
        return url;
      }
      pathname = url.replace(LANG_PATTERN, `/${lang}/$\``);
    } else {
      pathname = url.replace(/^\/?(.*)/, `/${lang}/$1`);
    }

    return pathname;
  };
};
