import { setRootStyle } from './index';

describe('setRootStyle', () => {
  it('sets a css custom property on the document root', () => {
    setRootStyle('--accent-color', '#f00');

    expect(
      document.documentElement.style.getPropertyValue('--accent-color')
    ).toBe('#f00');
  });
});
