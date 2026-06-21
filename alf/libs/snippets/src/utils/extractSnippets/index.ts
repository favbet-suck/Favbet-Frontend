import { isEmpty } from 'lodash-es';
import { ExtractSnippetsProps, SnippetsResponse } from '../../store/types';

const extractSnippets = ({
  snippetIds,
  data,
  fallback
}: ExtractSnippetsProps): SnippetsResponse => {
  if (!data) {
    return {};
  }

  const result = { ...(data || {}) };

  return snippetIds?.reduce((memo, id) => {
    return {
      ...memo,
      [id]: (!isEmpty(data?.[id]) && data?.[id]) || fallback?.[id]
    };
  }, result);
};

export default extractSnippets;
