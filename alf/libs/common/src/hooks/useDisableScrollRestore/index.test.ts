import { renderHook } from '@testing-library/react';
import { useDisableScrollRestore } from './index';

describe('useDisableScrollRestore', () => {
  it('sets scroll restoration to manual when supported', () => {
    const history = window.history as History & { scrollRestoration?: string };
    history.scrollRestoration = 'auto';

    renderHook(() => useDisableScrollRestore());

    expect(history.scrollRestoration).toBe('manual');
  });
});
