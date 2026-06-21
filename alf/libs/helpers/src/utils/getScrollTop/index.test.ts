import { getScrollTop } from './index';

describe('helpers/utils/getScrollTop', () => {
  it('return document scrollTop', () => {
    document.scrollingElement!.scrollTop = 100;

    expect(getScrollTop()).toBe(100);
  });

  it('return element scrollTop', () => {
    const el = document.createElement('div');
    el.scrollTop = 200;

    expect(getScrollTop(el)).toBe(200);
  });
});
