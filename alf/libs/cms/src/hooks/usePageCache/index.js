// import { useCallback, useContext } from 'react';
// import { SiteSettingsContext } from '@namespace/cms';
// import { useComplexCache } from './useComplexCache';
// import { getPageConfig, prepareFallback } from './api/getPageConfig';
//
// const LRU_LIMIT = 20;
// export const STORAGE_NAME = 'pages';
//
// export const usePageCache = () => {
//   const [{ appVersion, pagesVersion = {} }] = useContext(SiteSettingsContext);
//   const [, , addItem, getItem, removePage] = useComplexCache(LRU_LIMIT, {
//     name: 'pagesCache',
//     version: appVersion,
//     upgrade: (cache) => {
//       if (!Object.values(cache.objectStoreNames).includes(STORAGE_NAME)) {
//         cache.createObjectStore(STORAGE_NAME);
//       }
//     }
//   });
//
//   const addPage = useCallback(
//     (pathname, config) =>
//       addItem(
//         pathname,
//         config,
//         STORAGE_NAME,
//         `${appVersion}-${pagesVersion[pathname] || ''}`
//       ),
//     [pagesVersion, appVersion]
//   );
//
//   const getPage = useCallback(
//     (rootPath, pathname, formFactor, FALLBACK_PAGES) =>
//       getItem(
//         `${appVersion}-${pagesVersion[pathname] || ''}`,
//         pathname,
//         STORAGE_NAME,
//         async () => {
//           const { config, fallback } = await getPageConfig({
//             path: rootPath,
//             fullPath: pathname,
//             formFactor,
//             FALLBACK_PAGES
//           });
//
//           if (fallback.batch) {
//             const { batch, ...pages } = fallback;
//             Object.entries(pages).forEach(([url, pageConfig]) =>
//               addPage(url, prepareFallback(pageConfig, formFactor))
//             );
//           } else {
//             addPage(pathname, config);
//           }
//
//           return config;
//         }
//       ),
//     [getItem, appVersion, pagesVersion]
//   );
//
//   return [addPage, getPage, removePage];
// };
