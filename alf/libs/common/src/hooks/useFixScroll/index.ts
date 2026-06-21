import type { RefObject } from 'react';
import { useEffect } from 'react';
import { disableBodyScroll } from 'body-scroll-lock';
import { COMPONENTS_TYPES } from '@namespace/cms';
import { POST_MESSAGE_TYPES, usePostMessage } from '@namespace/widget';
import { useFixScrollActions } from './store/actions';
import { useFixScrollStore } from './store/store';

const { DISABLE_SCROLL, ENABLE_SCROLL } = POST_MESSAGE_TYPES || {};

export const useFixScroll = (
  key = '',
  targetRef: RefObject<HTMLElement | null>,
  deps = false
): void => {
  const layers = useFixScrollStore('layers');
  const { ADD_LAYER, REMOVE_LAYER } = useFixScrollActions();

  const { postMessage } = usePostMessage();

  useEffect(() => () => REMOVE_LAYER(key), []);

  useEffect(() => {
    if (targetRef?.current && layers.length > 0) {
      disableBodyScroll(targetRef.current);
    }
  }, [layers, targetRef]);

  useEffect(() => {
    if (deps) {
      ADD_LAYER(key);
    } else {
      REMOVE_LAYER(key);
    }
  }, [deps]);

  useEffect(() => {
    if (key === COMPONENTS_TYPES.BET_SLIP) {
      if (deps) {
        postMessage(DISABLE_SCROLL, '');
      } else {
        postMessage(ENABLE_SCROLL, '');
      }
    }
  }, [deps, key]);
};
