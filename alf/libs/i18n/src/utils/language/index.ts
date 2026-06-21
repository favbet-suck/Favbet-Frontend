import { LANG_PATTERN } from '../../constants';

export const updateUrlLang = (
  location: Location,
  lang: string,
  hiddenLang: string
) => {
  let { pathname } = location;

  if (lang === hiddenLang) {
    // remove lang
    pathname = pathname.replace(LANG_PATTERN, '/');
  } else {
    // add lang
    const pattern = LANG_PATTERN.test(pathname) ? LANG_PATTERN : /^\/?/;
    pathname = pathname.replace(pattern, `/${lang}/`);
  }

  return {
    ...location,
    pathname
  };
};

export const getAvailableLanguageFromPath = (
  pathname: string,
  languages: string[]
) => {
  const match = pathname.match(LANG_PATTERN);
  if (match) {
    const pathnameFirstPart = match[1];
    if (languages.includes(pathnameFirstPart)) {
      return pathnameFirstPart;
    }
  }

  return null;
};

export const getLanguageFromPath = (pathname: string) => {
  const match = pathname.match(LANG_PATTERN);
  if (match) {
    return match[1];
  }

  return null;
};
