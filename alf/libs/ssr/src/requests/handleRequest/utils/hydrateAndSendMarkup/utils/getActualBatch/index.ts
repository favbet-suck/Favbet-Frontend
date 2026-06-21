import { getPathParts } from '@namespace/cms/src/api/getPageConfig';
import { getMatchedPathFromBatch } from '@namespace/cms/src/utils/getMatchedPathFromBatch';
import { BatchConfig, Url } from '../../../../../../types/types';
import { getPath } from '../../../../../../utils/getPath';

export const getActualBatch = (
  batch: BatchConfig = {},
  url: Url
): BatchConfig => {
  const normalizedBatch = Object.keys(batch).reduce<BatchConfig>(
    (acc, batchPath) => {
      const normalizedBatchPath = batchPath.split('/:')[0];
      return { ...acc, [normalizedBatchPath]: batch[batchPath] };
    },
    {}
  );

  const path = getPath(url);
  const matchedPath = getMatchedPathFromBatch(normalizedBatch, path);

  const oldMatchedPath = getPathParts(path).reduce(
    (memo: BatchConfig, curr: string) =>
      (normalizedBatch[curr] && { [curr]: normalizedBatch[curr] }) ||
      (normalizedBatch[`${curr}/`] && {
        [curr]: normalizedBatch[`${curr}/`]
      }) ||
      memo,
    {}
  );

  return (
    (matchedPath && { [matchedPath]: normalizedBatch[matchedPath] }) ||
    oldMatchedPath
  );
};
