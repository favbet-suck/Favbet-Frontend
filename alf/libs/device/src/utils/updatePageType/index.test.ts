import { updatePageType } from './index';

const mockResultDesktop = {
  pageType: 'desktop',
  realPageType: 'desktop',
  isMobile: false,
  isTablet: false,
  isDesktop: true
} as const;

const mockResultMobile = {
  pageType: 'mobile',
  realPageType: 'mobile',
  isMobile: true,
  isTablet: false,
  isDesktop: false
} as const;

const mockResultTablet = {
  pageType: 'mobile',
  realPageType: 'tablet',
  isMobile: false,
  isTablet: true,
  isDesktop: false
} as const;

describe('@device/utils/updatePageType', () => {
  it('should return current pageType and params for desktop', () => {
    const result = updatePageType('desktop');
    expect(result).toEqual(mockResultDesktop);
  });

  it('should return current pageType and params for mobile', () => {
    const result = updatePageType('mobile');
    expect(result).toEqual(mockResultMobile);
  });

  it('should return current pageType and params for tablet', () => {
    const result = updatePageType('tablet');
    expect(result).toEqual(mockResultTablet);
  });
});
