import { getSlideImage } from '../getSlideImage';

export const getSlidePlatformImage = (
  slide = {},
  pageType = 'mobile',
  language = 'en',
  currency,
  getImg
) => getSlideImage(slide[pageType], language, currency, getImg);
