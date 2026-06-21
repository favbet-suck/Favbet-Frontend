import { setRootClassName } from './index';

describe('setRootClassName', () => {
  afterEach(() => {
    document.documentElement.className = '';
  });

  it('toggles classes by default', () => {
    setRootClassName(['first', 'second']);

    expect(document.documentElement).toHaveClass('first', 'second');

    setRootClassName(['first']);

    expect(document.documentElement).not.toHaveClass('first');
  });

  it('adds classes when set is true', () => {
    setRootClassName(['active'], true);

    expect(document.documentElement).toHaveClass('active');
  });

  it('removes classes when set is false', () => {
    document.documentElement.classList.add('active');

    setRootClassName(['active'], false);

    expect(document.documentElement).not.toHaveClass('active');
  });
});
