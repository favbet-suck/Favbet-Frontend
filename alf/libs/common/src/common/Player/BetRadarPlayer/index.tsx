/* eslint-disable jsx-a11y/media-has-caption */
import { FC, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { v4 as uuid } from 'uuid';
import { PLAYBACK_ANALYTICS_DELAY } from '../../../constants';
import { CSS_TAG_ID, CSS_URL, SCRIPT_TAG_ID, SCRIPT_URL } from './constants';
import type {
  AvvPlayer,
  BetRadarPlayerConfig,
  BetRadarPlayerProps
} from './types';
import { loadResource } from './utils';

import styles from './index.module.css';

// todo disablePictureInPicture
// todo disableRemotePlayback

// https://docs.betradar.com/display/BD/AudioVisual+Video+Player
// https://avplayer-cdn.akamaized.net/docs/classes/VideoPlayer.html
export const BetRadarPlayer: FC<BetRadarPlayerProps> = ({
  streamUrl,
  allowFullScreen = true,
  mute = false,
  autoplay = true,
  className,
  setError,
  trackBroadcast
}) => {
  const id = useRef(`player_${uuid()}`);
  const [isLoaded, setIsLoaded] = useState(false);
  const trackBroadcastRef = useRef(trackBroadcast);

  useEffect(() => {
    trackBroadcastRef.current = trackBroadcast;
  }, [trackBroadcast]);

  useEffect(() => {
    if (window.avvpl) {
      setIsLoaded(true);
      return;
    }

    loadResource({ id: SCRIPT_TAG_ID, src: SCRIPT_URL }, () =>
      setIsLoaded(true)
    );
    loadResource({
      tagName: 'link',
      id: CSS_TAG_ID,
      href: CSS_URL,
      rel: 'stylesheet',
      type: 'text/css'
    });
  }, []);

  useEffect(() => {
    if (!isLoaded || !window.avvpl) {
      return;
    }

    if (!window.avvpl.setupPlayer) {
      console.error('Error loading avvpl player.');
      return;
    }

    const config: BetRadarPlayerConfig = {
      id: id.current,
      allowFullScreen,
      autoplay,
      mute,
      trackLiveEdge: true
    };

    // eslint-disable-next-line new-cap
    const player: AvvPlayer = new window.avvpl.setupPlayer(config);

    let timeoutId: ReturnType<typeof setTimeout>;
    player.on?.('error', (err: unknown) => {
      clearTimeout(timeoutId);
      console.error('avvpl player error', err);
      setError(err);
    });

    player.once?.('play', () => {
      timeoutId = setTimeout(
        () => trackBroadcastRef.current?.(),
        PLAYBACK_ANALYTICS_DELAY
      );
    });

    // eslint-disable-next-line consistent-return
    return () => {
      clearTimeout(timeoutId);
      player.remove?.();
    };
  }, [allowFullScreen, autoplay, isLoaded, mute, setError]);

  return (
    <div id={id.current} className={clsx(styles.root, className)}>
      <video>
        <source src={streamUrl} />
      </video>
    </div>
  );
};
