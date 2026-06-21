import { useEffect, useRef } from 'react';
import { Iframe } from '@alf/uikit';
import type { IframeProps } from '@alf/uikit/src/components/Iframe';
import { PLAYBACK_ANALYTICS_DELAY } from '@namespace/common';
import { IS_PRERENDER } from '@namespace/helpers';

type PlayerIframeProps = IframeProps & {
  trackBroadcast?: () => void;
};

export const PlayerIframe = ({
  trackBroadcast,
  ...props
}: PlayerIframeProps) => {
  const trackBroadcastRef = useRef(trackBroadcast);

  useEffect(() => {
    trackBroadcastRef.current = trackBroadcast;
  }, [trackBroadcast]);

  useEffect(() => {
    const timeoutId = IS_PRERENDER
      ? undefined
      : setTimeout(
          () => trackBroadcastRef.current?.(),
          PLAYBACK_ANALYTICS_DELAY
        );

    return () => clearTimeout(timeoutId);
  }, []);

  if (IS_PRERENDER) {
    return null;
  }

  return <Iframe {...props} />;
};
