import { COOKIE_MANAGEMENT_TYPES, removeCookie } from '@namespace/helpers';
import { CookieManagementType, CookieTypes } from '../../types';
import { getRootDomain } from '../getRootDomain';

export const removeOptionalCookies = (
  cookieManagementType: string = '',
  cookieTypes: CookieTypes = {}
): void => {
  const cookieManagementTypes = cookieManagementType
    ?.split(',')
    .filter((i) => i !== COOKIE_MANAGEMENT_TYPES.NECESSARY);

  const { optionalCookiesList, optionalMatchCookiesList } =
    cookieManagementTypes.reduce<{
      optionalCookiesList: string[];
      optionalMatchCookiesList: string[];
    }>(
      (acc, i) => ({
        optionalCookiesList: [
          ...acc.optionalCookiesList,
          ...(cookieTypes[i as CookieManagementType]?.optionalCookiesList || [])
        ],
        optionalMatchCookiesList: [
          ...acc.optionalMatchCookiesList,
          ...(cookieTypes[i as CookieManagementType]
            ?.optionalMatchCookiesList || [])
        ]
      }),
      { optionalCookiesList: [], optionalMatchCookiesList: [] }
    );

  const matchCookiesList = optionalMatchCookiesList
    .reduce<string[]>((acc, i) => {
      const regexp = new RegExp(i, 'g');
      const item = document.cookie?.match(regexp) || [];
      return [...acc, ...(Array.isArray(item) ? item : [item])];
    }, [])
    .filter(Boolean);

  for (const i of [...optionalCookiesList, ...matchCookiesList]) {
    removeCookie(i);
    removeCookie(i, { path: '/', domain: getRootDomain() });
  }
};
