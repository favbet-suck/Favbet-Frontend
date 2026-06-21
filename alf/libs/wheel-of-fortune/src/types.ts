import { CSSProperties } from 'react';
import { segmentsTypes } from './components/Wheel/config';

type SegmentContentMap = keyof typeof segmentsTypes;

export type WheelSegment = {
  id: string | number;
  value: string | number;
  type: SegmentContentMap;
};

export type WheelSettings = {
  enabled: boolean;
  settings: WheelSegment[];
};

export interface CustomCSSProperties extends CSSProperties {
  '--height'?: string;
  '--segment-count'?: number;
  '--idx'?: number;
}
