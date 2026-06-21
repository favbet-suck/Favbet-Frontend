import { lazy, ReactElement, Suspense } from 'react';
import { Loader } from '../Loader';
import type { BetRadarPlayerProps } from './BetRadarPlayer/types';

const BetRadarPlayer = lazy(() =>
  import('./BetRadarPlayer').then((module) => ({
    default: module.BetRadarPlayer
  }))
);

export const VideoPlayer = ({
  streamUrl,
  autoplay = true,
  className = '',
  setError,
  ...other
}: BetRadarPlayerProps): ReactElement => (
  <Suspense fallback={<Loader />}>
    <BetRadarPlayer
      streamUrl={streamUrl}
      autoplay={autoplay}
      className={className}
      setError={setError}
      {...other}
    />
  </Suspense>
);
