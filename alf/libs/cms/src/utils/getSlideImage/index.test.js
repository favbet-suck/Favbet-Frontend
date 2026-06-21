import { getSlideImage } from './index';

describe('getSlideImage', () => {
  const baseSlide = {
    defaultImageLink: 'default.jpg',
    defaultImageLinkDark: 'default-dark.jpg',
    images: [
      {
        lang: 'en',
        imagePath: 'en.jpg',
        imagePathDark: 'en-dark.jpg',
        link: 'link.jpg',
        linkDark: 'link-dark.jpg',
        imagesPerCurrency: [
          {
            currency: 'usd',
            imagePath: 'usd.jpg',
            imagePathDark: 'usd-dark.jpg'
          }
        ]
      }
    ]
  };

  it('should return currency image if exists', () => {
    const result = getSlideImage(baseSlide, 'en', 'usd');

    expect(result).toBe('usd.jpg');
  });

  it('should return result of getImg for currency image if it returns value', () => {
    const mockGetImg = jest.fn().mockReturnValue('processed-usd.jpg');

    const result = getSlideImage(baseSlide, 'en', 'usd', mockGetImg);

    expect(mockGetImg).toHaveBeenCalledWith('usd.jpg', 'usd-dark.jpg');
    expect(result).toBe('processed-usd.jpg');
  });

  it('should fallback to language image if currency image not found', () => {
    const result = getSlideImage(baseSlide, 'en', 'eur');

    expect(result).toBe('en.jpg');
  });

  it('should fallback to link image if no language image', () => {
    const slide = {
      ...baseSlide,
      images: [
        {
          lang: 'en',
          link: 'link.jpg'
        }
      ]
    };

    const result = getSlideImage(slide, 'en', 'usd');

    expect(result).toBe('link.jpg');
  });

  it('should fallback to default image if nothing else found', () => {
    const slide = {
      defaultImageLink: 'default.jpg',
      images: []
    };

    const result = getSlideImage(slide, 'en', 'usd');

    expect(result).toBe('default.jpg');
  });

  it('should return empty string if slide is undefined', () => {
    const result = getSlideImage(undefined);

    expect(result).toBe('');
  });

  it('should use defaultImageLink if getImg returns falsy', () => {
    const mockGetImg = jest.fn().mockReturnValue(null);

    const result = getSlideImage(baseSlide, 'en', 'eur', mockGetImg);

    expect(result).toBe('en.jpg');
  });

  it('should respect priority: currency > language > link > default', () => {
    const slide = {
      defaultImageLink: 'default.jpg',
      images: [
        {
          lang: 'en',
          imagePath: 'lang.jpg',
          link: 'link.jpg',
          imagesPerCurrency: [{ currency: 'usd', imagePath: 'currency.jpg' }]
        }
      ]
    };

    const result = getSlideImage(slide, 'en', 'usd');

    expect(result).toBe('currency.jpg');
  });
});
