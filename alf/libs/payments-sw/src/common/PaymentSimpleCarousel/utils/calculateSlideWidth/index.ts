import { SPACE_BETWEEN } from '../../index';

export const calculateSlideWidth = (
  slidesCount: number,
  wrapperWidth: number
) => {
  if (slidesCount === 0) {
    return 0;
  }

  if (slidesCount === 1) {
    return wrapperWidth / 2;
  }

  if (slidesCount === 2) {
    return (wrapperWidth - SPACE_BETWEEN) / 2;
  }

  return (wrapperWidth - 2 * SPACE_BETWEEN) / 3;
};
