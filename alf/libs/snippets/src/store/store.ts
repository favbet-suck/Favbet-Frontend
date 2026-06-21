import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { SnippetsResponse, SnippetsState } from './types';

export const initialState: SnippetsState = {
  snippets: {},
  newSnippetIds: [],
  fallbackSnippets: {}
};

const init = ({
  FALLBACK_SNIPPETS
}: { FALLBACK_SNIPPETS?: SnippetsResponse } = {}) => {
  return (state: SnippetsState): SnippetsState => {
    if (FALLBACK_SNIPPETS) {
      return {
        ...state,
        fallbackSnippets: FALLBACK_SNIPPETS
      };
    }
    return state;
  };
};

export const useSnippetsStore = createHookStore<SnippetsState>(
  STORE_NAMES.SNIPPETS,
  initialState,
  undefined,
  init
);
