import { getSlideImage } from '../getSlideImage';
import { getSlidePlatformImage } from './index';

jest.mock('../getSlideImage', () => ({
  getSlideImage: jest.fn()
}));

describe('getSlidePlatformImage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call getSlideImage with correct arguments', () => {
    const slide = {
      mobile: { some: 'data' }
    };

    getSlideImage.mockReturnValue('result.jpg');

    const result = getSlidePlatformImage(
      slide,
      'mobile',
      'en',
      'usd',
      jest.fn()
    );

    expect(getSlideImage).toHaveBeenCalledWith(
      slide.mobile,
      'en',
      'usd',
      expect.any(Function)
    );

    expect(result).toBe('result.jpg');
  });

  it('should use default parameters when not provided', () => {
    const slide = {
      mobile: { some: 'data' }
    };

    getSlideImage.mockReturnValue('default-result.jpg');

    const result = getSlidePlatformImage(slide);

    expect(getSlideImage).toHaveBeenCalledWith(
      slide.mobile,
      'en',
      undefined,
      undefined
    );

    expect(result).toBe('default-result.jpg');
  });

  it('should pass empty object if slide is undefined', () => {
    getSlideImage.mockReturnValue('empty.jpg');

    const result = getSlidePlatformImage(undefined);

    expect(getSlideImage).toHaveBeenCalledWith(
      undefined,
      'en',
      undefined,
      undefined
    );

    expect(result).toBe('empty.jpg');
  });

  it('should support custom pageType', () => {
    const slide = {
      desktop: { test: 1 }
    };

    getSlideImage.mockReturnValue('desktop.jpg');

    const result = getSlidePlatformImage(slide, 'desktop', 'de', 'eur');

    expect(getSlideImage).toHaveBeenCalledWith(
      slide.desktop,
      'de',
      'eur',
      undefined
    );

    expect(result).toBe('desktop.jpg');
  });
});
