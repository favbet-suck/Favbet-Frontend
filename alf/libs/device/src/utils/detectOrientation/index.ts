import { LANDSCAPE, PORTRAIT } from '../../constants';
import { Orientation } from '../../types';

export const detectOrientation = (): Orientation => {
  let orientation: string;

  if ('orientation' in window) {
    orientation = Math.abs(window.orientation) === 90 ? LANDSCAPE : PORTRAIT;
  } else {
    const { innerHeight, innerWidth } = window as Window;

    orientation = innerHeight / innerWidth < 1 ? LANDSCAPE : PORTRAIT;
  }

  return {
    isLandscape: orientation === LANDSCAPE,
    isPortrait: orientation === PORTRAIT
  };
};
