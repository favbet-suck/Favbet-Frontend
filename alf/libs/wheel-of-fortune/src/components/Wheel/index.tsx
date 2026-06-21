import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState
} from 'react';
import { Box } from '@alf/uikit';
import border from '../../assets/border-image.svg?url';
import centerBall from '../../assets/center-ball-with-text.svg?url';
import centerShadow from '../../assets/center-shadow.svg?url';
import centerStar from '../../assets/center-star.svg?url';
import centerStarWith12Spokes from '../../assets/center-star-with-12-spokes.svg?url';
import { CustomCSSProperties, WheelSegment } from '../../types';
import { WheelSegmentItems } from './components/WheelSegmentItems';
import { defaultSegments } from './config';

import styles from './index.module.css';

type PropsType = {
  segments?: WheelSegment[];
  onFinished: (segment: WheelSegment) => void;
  setDisabled: (value: boolean) => void;
};

export const Wheel = forwardRef(
  ({ segments = [], onFinished, setDisabled }: PropsType, ref) => {
    const wheelRef = useRef<HTMLUListElement | null>(null);
    const animationRef = useRef<Animation | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);

    const [isSpinning, setIsSpinning] = useState(false);
    const [winnedSegmentId, setWinnedSegmentId] = useState<
      number | string | undefined
    >();

    // To place the first sector on north of wheel
    const [currentRotation] = useState(0);

    const spinWheel = () => {
      if (isSpinning || !segments.length) {
        return;
      }

      setDisabled(true);
      setIsSpinning(true);

      animationRef.current =
        wheelRef.current?.animate(
          [
            { transform: `rotate(${currentRotation}deg)` },
            { transform: `rotate(${currentRotation + 360}deg)` }
          ],
          {
            duration: 500,
            easing: 'linear',
            fill: 'forwards',
            iterations: Infinity
          }
        ) || null;
    };

    const stopAndSpinToWinningSegment = (winningSegment: number | string) => {
      if (animationRef.current) {
        animationRef.current.cancel();
      }

      const totalSegments = segments.length;
      const segmentAngle = 360 / totalSegments;
      const additionalSpins = 6 * 360; // Add 3 full spins

      const winningIndex = segments.findIndex(
        (segment) => segment.id === winningSegment
      );

      const finalAngle = 360 - winningIndex * segmentAngle;
      const newRotation = currentRotation + additionalSpins + finalAngle;

      if (wheelRef.current) {
        wheelRef.current.animate(
          [
            { transform: `rotate(${currentRotation}deg)` },
            {
              transform: `rotate(${newRotation}deg)`
            }
          ],
          {
            easing: 'ease-out',
            duration: 4500,
            fill: 'forwards'
          }
        ).onfinish = () => {
          setIsSpinning(false);
          onFinished(segments[winningIndex]);
          setWinnedSegmentId(winningSegment);
          setDisabled(false);
        };
      }
    };

    const emergencyStop = () => {
      setIsSpinning(false);
      setDisabled(true);

      if (animationRef.current) {
        animationRef.current.cancel();
      }
    };

    useImperativeHandle(ref, () => ({
      spinWheel,
      stopAndSpinToWinningSegment,
      emergencyStop,
      height: containerRef.current?.getBoundingClientRect().height
    }));

    return (
      <Box
        ref={containerRef}
        className={styles.wheelWrapper}
        style={
          {
            '--segment-count': segments.length
              ? segments.length
              : defaultSegments.length
          } as CustomCSSProperties
        }
      >
        <Box className={styles.shadowContainer} />
        <Box component="ul" ref={wheelRef} className={styles.segmentsContainer}>
          <WheelSegmentItems
            segments={segments.length ? segments : defaultSegments}
            winnedSegmentId={winnedSegmentId}
          />
        </Box>
        <img src={border} alt="wheel wrap" className={styles.borderImage} />
        <img
          src={centerShadow}
          alt="center shadow"
          className={styles.centerShadow}
        />
        <img
          src={segments.length === 12 ? centerStarWith12Spokes : centerStar}
          alt="star"
          className={styles.centerStar}
        />
        <img src={centerBall} alt="ball" className={styles.centerBall} />
      </Box>
    );
  }
);
