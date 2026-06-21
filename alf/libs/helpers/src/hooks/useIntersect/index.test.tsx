import useIntersect from './index';

const observe = jest.fn();
const disconnect = jest.fn();

window.IntersectionObserver = jest.fn(() => ({
  root: null,
  rootMargin: '',
  scrollMargin: '',
  thresholds: [],
  observe,
  disconnect,
  takeRecords() {
    return [];
  },
  unobserve() {
    return null;
  }
}));

describe('helpers/src/hooks/useIntersect', () => {
  it('useIntersect, not have node', () => {
    const { result } = global.renderHookWithProps({
      providers: [],
      getHook: () => useIntersect({ root: null, rootMargin: '0', threshold: 0 })
    });

    expect(result.current[1]).toEqual({});
    expect(disconnect).toHaveBeenCalledTimes(1);
  });

  it('useIntersect, have node', () => {
    const { result, rerender } = global.renderHookWithProps({
      providers: [],
      getHook: () => useIntersect({ root: null, rootMargin: '0', threshold: 0 })
    });
    const div = document.createElement('div');
    div.innerHTML = '12345';

    result.current[0](div);

    rerender();

    expect(observe).toHaveBeenCalledTimes(1);
    expect(disconnect).toHaveBeenCalledTimes(3);
  });
});
