import { replaceRouterState } from './index';

describe('replaceRouterState', () => {
  const originalDescriptor = Object.getOwnPropertyDescriptor(
    window.history,
    'state'
  );
  const replaceStateMock = jest
    .spyOn(window.history, 'replaceState')
    .mockImplementation(() => {});

  const setHistoryState = (state: unknown) => {
    Object.defineProperty(window.history, 'state', {
      configurable: true,
      value: state
    });
  };

  const restoreHistoryState = () => {
    if (originalDescriptor) {
      Object.defineProperty(window.history, 'state', originalDescriptor);
    }
  };

  afterEach(() => {
    replaceStateMock.mockClear();
    restoreHistoryState();
  });

  afterAll(() => {
    replaceStateMock.mockRestore();
    restoreHistoryState();
  });

  it('does nothing when history state is missing', () => {
    setHistoryState(null);

    replaceRouterState({ test: true });

    expect(replaceStateMock).not.toHaveBeenCalled();
  });

  it('defaults unused to an empty string when not provided', () => {
    setHistoryState({ idx: 2, key: 'default-key' });

    replaceRouterState({ test: false });

    expect(replaceStateMock).toHaveBeenCalledWith(
      { idx: 2, key: 'default-key', usr: { test: false } },
      '',
      undefined
    );
  });

  it('replaces history state with react-router format', () => {
    setHistoryState({ idx: 1, key: 'key' });

    replaceRouterState({ test: true }, 'title', '/next');

    expect(replaceStateMock).toHaveBeenCalledWith(
      { idx: 1, key: 'key', usr: { test: true } },
      'title',
      '/next'
    );
  });
});
