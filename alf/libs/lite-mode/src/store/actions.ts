import { omit } from 'lodash-es';
import type { ImageCacheState } from './store';
import { useLiteModeStore } from './store';

type ActionsCreatorParams = {
  setState: typeof useLiteModeStore.setState;
  getState: typeof useLiteModeStore.getState;
};

export const actionsCreator = ({
  setState,
  getState
}: ActionsCreatorParams) => ({
  SET_LITE_MODE: async (liteMode: boolean) => {
    setState({ liteMode });
  },
  SET_IMAGE_CACHE: (src: string, cache: Partial<ImageCacheState>) => {
    const prev = getState().imageCache[src] || {
      objectUrl: null,
      fetchTried: false
    };
    setState({
      imageCache: {
        ...getState().imageCache,
        [src]: { ...prev, ...cache }
      }
    });
  },
  CLEAR_IMAGE_CACHE: (src: string) => {
    const { imageCache } = getState();
    setState({ imageCache: omit(imageCache, src) });
  }
});

export const liteModeActions = actionsCreator(useLiteModeStore);
