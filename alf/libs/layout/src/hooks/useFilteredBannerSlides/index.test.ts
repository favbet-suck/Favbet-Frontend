import { renderHook } from '@testing-library/react';
import { useI18n } from '@namespace/i18n';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { useFilteredBannerSlides } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('@namespace/segments', () => ({
  useUserSegmentsIncludes: jest.fn()
}));

const sampleSlides = [
  {
    id: '1',
    name: 'Slide 1',
    source: 'promo',
    defaultImageLink: 'link1.jpg',
    defaultImageLinkDark: 'link1-dark.jpg',
    images: [
      {
        lang: 'en',
        imagePath: 'img1.jpg',
        imagePathDark: 'img1-dark.jpg',
        imagesPerCurrency: [
          {
            currency: 'USD',
            imagePath: 'usd-img1.jpg',
            imagePathDark: 'usd-img1-dark.jpg'
          }
        ]
      }
    ],
    tablet: {
      defaultImageLink: 'tablet-img1.jpg',
      defaultImageLinkDark: 'tablet-img1-dark.jpg',
      images: [
        {
          lang: 'en',
          imagePath: 'tablet-img1.jpg',
          imagePathDark: 'tablet-img1-dark.jpg',
          imagesPerCurrency: []
        }
      ]
    },
    action: 'open',
    url: '/promo-1',
    userSegments: ['user'],
    from: '2024-01-01',
    to: '2025-01-01'
  },
  {
    id: '2',
    name: 'Slide 2',
    source: 'promo',
    defaultImageLink: 'link2.jpg',
    images: [
      {
        lang: 'en',
        imagePath: 'img2.jpg',
        imagePathDark: 'img2-dark.jpg',
        imagesPerCurrency: []
      }
    ],
    tablet: {
      defaultImageLink: 'tablet-img2.jpg',
      images: []
    },
    action: 'open',
    url: '/promo-2',
    userSegments: ['ALL'],
    from: null,
    to: null
  },
  {
    id: '3',
    name: 'Slide 3',
    source: 'promo',
    defaultImageLink: 'link3.jpg',
    images: [],
    tablet: {
      defaultImageLink: 'tablet-img3.jpg',
      images: []
    },
    action: 'open',
    url: '/promo-3',
    userSegments: ['OLD'],
    from: '2023-01-01',
    to: '2023-12-31'
  }
];

describe('useFilteredBannerSlides', () => {
  const mockLocalTimeIsActual = jest.fn();
  const mockFilterSegments = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (useI18n as jest.Mock).mockReturnValue({
      f: {
        localTimeIsActual: mockLocalTimeIsActual,
        getDateTime: jest.fn()
      }
    });

    (useUserSegmentsIncludes as jest.Mock).mockImplementation(
      () => mockFilterSegments
    );
  });

  it('returns all matching slides when showOnlyFirstSlide is false', () => {
    mockLocalTimeIsActual.mockReturnValue(true);
    mockFilterSegments.mockReturnValue(true);

    const { result } = renderHook(() =>
      useFilteredBannerSlides({
        slides: sampleSlides,
        showOnlyFirstSlide: false
      })
    );

    expect(result.current.length).toBe(3);
    expect(result.current[0].id).toBe('1');
  });

  it('returns only the first matched slide when showOnlyFirstSlide is true', () => {
    mockLocalTimeIsActual.mockReturnValue(true);
    mockFilterSegments.mockReturnValue(true);

    const { result } = renderHook(() =>
      useFilteredBannerSlides({
        slides: sampleSlides,
        showOnlyFirstSlide: true
      })
    );

    expect(result.current.length).toBe(1);
    expect(result.current[0].id).toBe('1');
  });

  it('filters out slides where time is not valid', () => {
    mockLocalTimeIsActual.mockImplementation((from, to) => {
      return from === null && to === null;
    });
    mockFilterSegments.mockReturnValue(true);

    const { result } = renderHook(() =>
      useFilteredBannerSlides({
        slides: sampleSlides
      })
    );

    expect(result.current).toEqual([expect.objectContaining({ id: '2' })]);
  });

  it('filters out slides based on user segments', () => {
    mockLocalTimeIsActual.mockReturnValue(true);
    mockFilterSegments.mockImplementation((segments) =>
      segments.includes('user')
    );

    const { result } = renderHook(() =>
      useFilteredBannerSlides({
        slides: sampleSlides
      })
    );

    expect(result.current).toEqual([expect.objectContaining({ id: '1' })]);
  });
});
