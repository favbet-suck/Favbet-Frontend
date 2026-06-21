import { ComponentType, FC, ReactNode } from 'react';
import {
  CustomMode,
  Handles,
  Rail,
  Slider as SliderComponent,
  Tracks
} from 'react-compound-slider';
import clsx from 'clsx';
import { Box } from '../Box';
import { Handle } from './components/Handle';
import { SliderRail } from './components/SliderRail';
import { Track } from './components/Track';

import styles from './index.module.css';

interface CompoundSliderProps {
  domain: [number, number];
  defaultValues: number[];
  onUpdate?: (values: readonly number[]) => void;
  mode?: 1 | 2 | 3 | CustomMode;
  step?: number;
  className?: string;
}
interface SliderProps {
  domain: number[];
  values: number[];
  step: number;
  className: unknown;
  mode: unknown;
  onUpdate?: (values: ReadonlyArray<number>) => void;
  children?: ReactNode;
}

const Slider = SliderComponent as unknown as ComponentType<SliderProps>;

export const CompoundSlider: FC<CompoundSliderProps> = ({
  domain,
  defaultValues,
  onUpdate,
  mode = 2,
  step = 1,
  className
}) => (
  <Box
    className={clsx(className, styles.container)}
    data-role="compound-slider"
  >
    <Slider
      mode={mode}
      step={step}
      domain={domain}
      className={styles.rootSlider}
      onUpdate={onUpdate}
      values={defaultValues}
    >
      <Rail>
        {({ getRailProps }) => <SliderRail getRailProps={getRailProps} />}
      </Rail>
      <Handles>
        {({ handles, getHandleProps }) => (
          <Box direction="column">
            {handles.map((handle) => (
              <Handle
                key={handle.id}
                handle={handle}
                domain={domain}
                getHandleProps={getHandleProps}
              />
            ))}
          </Box>
        )}
      </Handles>
      <Tracks left={false} right={false}>
        {({ tracks, getTrackProps }) => (
          <Box direction="column">
            {tracks.map(({ id, source, target }) => (
              <Track
                key={id}
                source={source}
                target={target}
                getTrackProps={getTrackProps}
              />
            ))}
          </Box>
        )}
      </Tracks>
    </Slider>
  </Box>
);
