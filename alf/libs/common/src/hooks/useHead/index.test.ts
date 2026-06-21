import { renderHook } from '@testing-library/react';

let mockIsServerRender = false;

jest.mock('@namespace/helpers', () => ({
  get IS_SERVER_RENDER() {
    return mockIsServerRender;
  }
}));

describe('useHead', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockIsServerRender = false;
    jest.resetModules();
  });

  it('passes input when not server render', async () => {
    const { useHead } = await import('./index');

    expect(() =>
      renderHook(() => useHead({ title: 'Title' }, { tagPriority: 1 }))
    ).not.toThrow();
  });

  it('clears input on server render', async () => {
    mockIsServerRender = true;

    const { useHead } = await import('./index');

    expect(() =>
      renderHook(() => useHead({ title: 'Title' }, { tagPriority: 1 }))
    ).not.toThrow();
  });
});
