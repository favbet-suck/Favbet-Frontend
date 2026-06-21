import { act, renderHook } from '@testing-library/react';
import { usePaymentFormModal } from './index';

describe('usePaymentFormModal', () => {
  it('the default modal type should be an empty string', () => {
    const { result } = renderHook(() => usePaymentFormModal());
    const { modalType } = result.current;

    expect(modalType).toEqual('');
  });

  it('should set document body overflow to hidden when modal is opened', () => {
    const { result } = renderHook(() => usePaymentFormModal());

    act(() => {
      result.current.showModal('Payment Details', 'edit');
    });

    expect(document.body.style.overflow).toBe('hidden');
  });

  it('should set document body overflow to auto when modal is closed', () => {
    const { result } = renderHook(() => usePaymentFormModal());

    act(() => {
      result.current.showModal('Payment Details', 'edit');
    });

    expect(document.body.style.overflow).toBe('hidden');

    act(() => {
      result.current.hideModal();
    });

    expect(document.body.style.overflow).toBe('auto');
  });

  describe('Modal State Reset', () => {
    it('should set isOpenModal to false on hideModal', () => {
      const { result } = renderHook(() => usePaymentFormModal());
      act(() => {
        result.current.showModal('Payment Details', 'edit');
        result.current.hideModal();
      });
      expect(result.current.isOpenModal).toEqual(false);
    });

    it('should reset modalType to an empty string on hideModal', () => {
      const { result } = renderHook(() => usePaymentFormModal());
      act(() => {
        result.current.showModal('Payment Details', 'edit');
        result.current.hideModal();
      });
      expect(result.current.modalType).toEqual('');
    });
  });
});
