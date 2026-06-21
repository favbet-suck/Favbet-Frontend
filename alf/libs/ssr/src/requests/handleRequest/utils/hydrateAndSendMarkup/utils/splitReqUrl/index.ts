import { Url } from '../../../../../../types/types';

export const splitReqUrl = (
  url: Url = ''
): {
  rootPath: Url;
} => {
  const pathParts = url
    .split('?')[0]
    .split('/')
    .filter((part) => part?.length);

  return { rootPath: pathParts.length >= 2 ? `/${pathParts[1]}` : '/' };
};
