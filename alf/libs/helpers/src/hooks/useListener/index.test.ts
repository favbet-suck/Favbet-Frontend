import useListener from './index';

const mockCallback = jest.fn();

describe('helpers/src/hooks/useEnter', () => {
  it('useListener, callback not called', () => {
    global.renderHookWithProps({
      providers: [],
      getHook: () => useListener('keydown', mockCallback)
    });

    expect(mockCallback).toHaveBeenCalledTimes(0);
  });

  it('useListener, callback function after press "Enter"', () => {
    document.addEventListener = jest.fn((_event, callback: EventListener) => {
      callback({ key: 'Enter' } as KeyboardEvent);
    });
    global.renderHookWithProps({
      providers: [],
      getHook: () => useListener('keydown', mockCallback)
    });

    expect(mockCallback).toHaveBeenCalledTimes(1);
  });
});
