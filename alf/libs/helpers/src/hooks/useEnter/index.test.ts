import useEnter from './index';

const mockCallback = jest.fn();

describe('helpers/src/hooks/useEnter', () => {
  it('useEnter, callback not called', () => {
    global.renderHookWithProps({
      providers: [],
      getHook: () => useEnter(mockCallback)
    });

    expect(mockCallback).toHaveBeenCalledTimes(0);
  });

  it('useEnter, callback function after press "Enter"', () => {
    document.addEventListener = jest.fn((_event, callback: EventListener) => {
      callback({ key: 'Enter' } as KeyboardEvent);
    });
    global.renderHookWithProps({
      providers: [],
      getHook: () => useEnter(mockCallback)
    });

    expect(mockCallback).toHaveBeenCalledTimes(1);
  });
});
