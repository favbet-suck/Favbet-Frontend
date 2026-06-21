import React from 'react';
import { Box } from '@alf/uikit';
import { CustomCSSProperties, WheelSegment } from '../../../../types';
import { CircleSector } from '../../../CircleSector';
import { segmentContentMap } from '../../config';

import styles from '../../index.module.css';

type PropsType = {
  segments?: WheelSegment[];
  winnedSegmentId?: number | string;
};

const getCornerRadiusesBySegmentsCount = (segmentsCount: number) => {
  if (segmentsCount === 12) {
    return 15;
  }
  if (segmentsCount >= 10) {
    return 20;
  }

  return 25;
};

export const WheelSegmentItems = ({
  segments = [],
  winnedSegmentId
}: PropsType) => {
  const cornerRadius = getCornerRadiusesBySegmentsCount(segments.length);

  return (
    <>
      {segments.map(({ id, value, type }, index) => {
        const SegmentContent = segmentContentMap[type];

        return (
          <Box
            key={id}
            component="li"
            className={styles.segment}
            style={{ '--idx': index } as CustomCSSProperties}
          >
            <CircleSector
              radius={192}
              angle={360 / segments.length}
              stroke="#FFF"
              strokeWidth={winnedSegmentId === id ? 4 : 0}
              centerRoundingRadius={cornerRadius}
              cornerRadius={cornerRadius}
              className={styles.segmentBackgroundIcon}
              fill={
                index % 2 === 0
                  ? 'url(#CircleSector-gradient-dark)'
                  : 'url(#CircleSector-gradient-light)'
              }
            >
              <>
                <defs>
                  <linearGradient
                    id="CircleSector-gradient-light"
                    x1="150"
                    y1="150"
                    x2="73.9724"
                    y2="-8"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="#DAFF00" />
                    <stop offset="1" stop-color="#FF9600" />
                  </linearGradient>
                </defs>
                <defs>
                  <linearGradient
                    id="CircleSector-gradient-dark"
                    x1="187.488"
                    y1="61.3972"
                    x2="-66.26"
                    y2="65.0791"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="#605387" />
                    <stop offset="1" stop-color="#101119" />
                  </linearGradient>
                </defs>
              </>
            </CircleSector>
            <SegmentContent value={value} />
          </Box>
        );
      })}
    </>
  );
};
