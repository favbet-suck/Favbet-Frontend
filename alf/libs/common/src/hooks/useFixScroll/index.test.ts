import { createRef } from 'react';
import { renderHook } from '@testing-library/react';
import { useFixScroll } from './index';

const mockDisableBodyScroll = jest.fn();
const mockUseFixScrollStore = jest.fn();
const mockAddLayer = jest.fn();
const mockRemoveLayer = jest.fn();
const mockPostMessage = jest.fn();

jest.mock('body-scroll-lock', () => ({
  disableBodyScroll: (...args: string[]) => mockDisableBodyScroll(...args)
}));

jest.mock('@namespace/cms', () => ({
  COMPONENTS_TYPES: { BET_SLIP: 'bet_slip' }
}));

jest.mock('@namespace/widget', () => ({
  POST_MESSAGE_TYPES: {
    DISABLE_SCROLL: 'disable_scroll',
    ENABLE_SCROLL: 'enable_scroll'
  },
  usePostMessage: () => ({ postMessage: mockPostMessage })
}));

jest.mock('./store/actions', () => ({
  useFixScrollActions: () => ({
    ADD_LAYER: (...args: string[]) => mockAddLayer(...args),
    REMOVE_LAYER: (...args: string[]) => mockRemoveLayer(...args)
  })
}));

jest.mock('./store/store', () => ({
  useFixScrollStore: (...args: string[]) => mockUseFixScrollStore(...args)
}));

describe('useFixScroll', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseFixScrollStore.mockReturnValue([]);
  });

  it('adds and removes layer based on deps', () => {
    const ref = createRef<HTMLDivElement>();

    const { rerender, unmount } = renderHook(
      ({ deps }: { deps: boolean }) => useFixScroll('key', ref, deps),
      { initialProps: { deps: false } }
    );

    expect(mockRemoveLayer).toHaveBeenCalledWith('key');

    rerender({ deps: true });

    expect(mockAddLayer).toHaveBeenCalledWith('key');

    unmount();

    expect(mockRemoveLayer).toHaveBeenCalledWith('key');
  });

  it('disables body scroll when layers exist', () => {
    const ref = createRef<HTMLDivElement>();
    ref.current = document.createElement('div');
    mockUseFixScrollStore.mockReturnValue(['layer']);

    renderHook(() => useFixScroll('key', ref, true));

    expect(mockDisableBodyScroll).toHaveBeenCalledWith(ref.current);
  });

  it('posts messages for bet slip', () => {
    const ref = createRef<HTMLDivElement>();

    const { rerender } = renderHook(
      ({ deps }: { deps: boolean }) => useFixScroll('bet_slip', ref, deps),
      { initialProps: { deps: false } }
    );

    rerender({ deps: true });

    expect(mockPostMessage).toHaveBeenCalledWith('disable_scroll', '');

    rerender({ deps: false });

    expect(mockPostMessage).toHaveBeenCalledWith('enable_scroll', '');
  });
});
