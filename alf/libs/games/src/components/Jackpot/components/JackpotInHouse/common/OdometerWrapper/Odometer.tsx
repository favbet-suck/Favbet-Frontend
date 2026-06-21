/* eslint-disable no-new */

import type { RefObject } from 'react';
import { useEffect } from 'react';
import Odometer from 'tm-odometer';
import { useGetNumberOfDecimalPlaces } from '@namespace/common/src/hooks/useGetNumberOfDecimalPlaces';

import 'tm-odometer/themes/odometer-theme-default.css';
import styles from './index.module.css';

type OdometerWrapperProps = {
  textRef: RefObject<HTMLSpanElement>;
  initialValue: number | string;
  isCentsHidden?: boolean;
  setIsOdometerReady?: (isReady: boolean) => void;
  // Allow passing through any supported odometer options without strict typing
  [key: string]: unknown;
};

const OdometerWrapper = ({
  textRef,
  initialValue,
  isCentsHidden = false,
  setIsOdometerReady = () => {},
  ...options
}: OdometerWrapperProps) => {
  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();
  useEffect(() => {
    new Odometer({
      el: textRef.current,
      value: Number(initialValue).toFixed(numberOfDecimalPlaces),
      theme: 'default',
      duration: 2000,

      format: isCentsHidden
        ? '( ddd)'
        : // eslint-disable-next-line no-irregular-whitespace
          `( ddd).${'d'.repeat(numberOfDecimalPlaces)}`,
      ...options
      // formatFunction: (value) => value.toFixed(2) // FYI: it breaks spaces in numbers during animation
    });
    setIsOdometerReady(true);
  }, [isCentsHidden]);

  return (
    <span
      // need key because odometer lib won't remove cents without whole component remount
      key={`odometerWrapper-${isCentsHidden}`}
      className={styles.wrapper}
      ref={textRef}
    />
  );
};

export default OdometerWrapper;
