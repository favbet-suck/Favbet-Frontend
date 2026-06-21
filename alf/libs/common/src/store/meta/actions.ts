import { MetaDataState, useMetaDataStore } from './store';

type ActionsCreatorParams = {
  setState: (state: Partial<MetaDataState>) => void;
};

export const actionsCreator = ({ setState }: ActionsCreatorParams) => ({
  SET_REPLACERS: (replacers: MetaDataState['replacers']) =>
    setState({ replacers })
});

export const metaDataStoreActions = actionsCreator(useMetaDataStore);
