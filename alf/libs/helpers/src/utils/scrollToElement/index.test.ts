import { scrollTo } from '../scrollTo';
import { scrollToElement } from './index';

window.scrollY = 100;

jest.mock('../scrollTo', () => ({
  scrollTo: jest.fn()
}));

const scrollToMock = scrollTo as jest.Mock;

const div = document.createElement('div');

describe('helpers/utils/scrollToElement', () => {
  it('scrollTo not called', () => {
    scrollToElement();

    expect(scrollToMock).toHaveBeenCalledTimes(0);
  });

  it('scrollTo be called', () => {
    document.documentElement.style.setProperty('--header-height', '48px');

    scrollToElement(div);

    expect(scrollToMock).toHaveBeenLastCalledWith({
      behavior: 'smooth',
      top: 42
    });
  });
});
