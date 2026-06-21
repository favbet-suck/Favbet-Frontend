import { act, renderHook } from '@testing-library/react';
import { usePaySenseModal } from './index';

describe('usePaySenseModal', () => {
  beforeEach(() => {
    document.body.style.overflow = 'auto';
  });

  it('should initialize with modal closed', () => {
    const { result } = renderHook(() => usePaySenseModal());

    expect(result.current.isModalOpen).toEqual(false);
  });

  it('should initialize with scroll unlocked', () => {
    renderHook(() => usePaySenseModal());

    expect(document.body.style.overflow).toEqual('auto');
  });

  it('should open modal', () => {
    const { result } = renderHook(() => usePaySenseModal());

    act(() => {
      result.current.showModal();
    });

    expect(result.current.isModalOpen).toEqual(true);
  });

  it('should lock scroll when modal is open', () => {
    const { result } = renderHook(() => usePaySenseModal());

    act(() => {
      result.current.showModal();
    });

    expect(document.body.style.overflow).toEqual('hidden');
  });

  it('should close modal', () => {
    const { result } = renderHook(() => usePaySenseModal());

    act(() => {
      result.current.showModal();
      result.current.hideModal();
    });

    expect(result.current.isModalOpen).toEqual(false);
  });

  it('should unlock scroll when modal is closed', () => {
    const { result } = renderHook(() => usePaySenseModal());

    act(() => {
      result.current.showModal();
      result.current.hideModal();
    });

    expect(document.body.style.overflow).toEqual('auto');
  });

  it('should cleanup scroll lock on unmount', () => {
    const { result, unmount } = renderHook(() => usePaySenseModal());

    act(() => {
      result.current.showModal();
    });

    unmount();

    expect(document.body.style.overflow).toEqual('auto');
  });
});
