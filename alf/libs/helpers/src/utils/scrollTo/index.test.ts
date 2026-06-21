import { getScrollTop } from '../getScrollTop';
import { scrollTo } from './index';

jest.mock('../getScrollTop', () => ({
  getScrollTop: jest.fn()
}));

const props = { top: 100, left: 100, behavior: 'auto' } as const;
const result = {
  top: 100,
  left: 100,
  behavior: 'auto'
};

const spyForScrollTo = jest.spyOn(window, 'scrollTo').mockImplementation();
const getScrollTopMock = getScrollTop as jest.Mock;

describe('helpers/utils/scrollTo', () => {
  afterAll(() => {
    jest.resetAllMocks();
  });

  it('scrollTo, LONG_PAGE > getScrollTop(), one call window.scrollTo', () => {
    jest.useFakeTimers();
    getScrollTopMock.mockImplementation(() => 100);

    scrollTo(props);

    expect(spyForScrollTo).not.toHaveBeenCalled(); // function isn't called immediately

    jest.runAllTimers();
    expect(spyForScrollTo).toHaveBeenNthCalledWith(1, result); // function called once after timeout
  });

  it('scrollTo, LONG_PAGE < getScrollTop(), two call window.scrollTo', () => {
    jest.useFakeTimers();
    getScrollTopMock.mockImplementation(() => 10000);

    scrollTo(props);

    jest.runAllTimers();

    expect(spyForScrollTo).toHaveBeenNthCalledWith(1, {
      top: 1600,
      left: 100,
      behavior: 'auto'
    });
    expect(spyForScrollTo).toHaveBeenNthCalledWith(2, {
      top: 100,
      left: 100,
      behavior: 'smooth'
    });
  });

  it.todo('should ignore timeout if behavior=instant');

  it.todo(
    'should cancel scroll on the same el if another scroll is called within timeout'
  );

  it.todo('should not cancel scroll if called on different el within timeout');
});
