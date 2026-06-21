import { useCallback, useEffect } from 'react';
import { omit } from 'lodash-es';
import { useNativeAppStore } from '../../store/store';

interface RefPathInPending {
  current: Record<string, () => void>;
}

interface EventData {
  cid: string;
  canRoute: boolean;
}

interface MessageEvent {
  data: EventData;
}

const useNativeMessageEventListener = ({
  refPathInPending = {} as RefPathInPending
}) => {
  const {
    isNativeApp,
    nativeAppConfig: { delegateRouting }
  } = useNativeAppStore();

  const receiveMessage = useCallback(
    (event: MessageEvent) => {
      console.log(event, event.data, 'NATIVE try receive');
      const { cid, canRoute } = event.data;
      if (refPathInPending.current[cid] && canRoute) {
        refPathInPending.current[cid]();
        Object.assign(refPathInPending, {
          current: omit(refPathInPending.current, [cid])
        });
      }
    },
    [refPathInPending]
  );

  useEffect(() => {
    if (isNativeApp && delegateRouting) {
      window.addEventListener('message', receiveMessage);
      return () => {
        window.removeEventListener('message', receiveMessage);
      };
    }
    return () => {};
  }, [receiveMessage, isNativeApp, delegateRouting]);
};

export default useNativeMessageEventListener;
