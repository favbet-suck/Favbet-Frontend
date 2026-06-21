import { mergeDeepWith } from 'ramda';
import { type BaseStore, makeActions } from '@namespace/helpers-store';
import { useSnippetsStore } from './store';
import { SnippetsState } from './types';

export const actionsCreator = ({ setState }: BaseStore<SnippetsState>) => ({
  SET_SNIPPETS: (newSnippets: SnippetsState['snippets'] = {}) => {
    const currentState = useSnippetsStore.getState();

    setState({
      snippets: mergeDeepWith(
        (s1, s2) => s2 ?? s1,
        currentState?.snippets || {},
        newSnippets
      ),
      newSnippetIds: []
    });
  },
  GET_SNIPPET: (id: string) => {
    const currentState = useSnippetsStore.getState();

    setState({
      newSnippetIds: [...(currentState?.newSnippetIds || []), id].filter(
        Boolean
      )
    });
  }
});

export const snippetsActions = makeActions(actionsCreator, useSnippetsStore);
