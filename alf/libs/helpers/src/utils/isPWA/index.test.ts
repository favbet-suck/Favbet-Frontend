import { isPWA } from './index';

describe('@device/utils/isPWA', () => {
  it('Should return true when display mode is standalone', () => {
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: query === '(display-mode: standalone)',
      media: query
    }));

    expect(isPWA()).toBe(true);
  });

  it('Should return false when display mode is not standalone', () => {
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: query !== '(display-mode: standalone)',
      media: query
    }));

    expect(isPWA()).toBe(false);
  });
});
