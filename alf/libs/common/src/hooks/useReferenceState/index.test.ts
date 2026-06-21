import { renderHook, waitFor } from '@testing-library/react';
import { useReferenceState } from './index';

const mockUseI18n = jest.fn();
const mockGetReferences = jest.fn();
const mockSetReference = jest.fn();

jest.mock('@namespace/i18n', () => ({
  useI18n: () => mockUseI18n()
}));

jest.mock('../../api', () => ({
  getReferences: (...args: string[]) => mockGetReferences(...args)
}));

jest.mock('../../store/reference', () => ({
  referenceActions: {
    setReference: (...args: string[]) => mockSetReference(...args)
  }
}));

describe('useReferenceState', () => {
  it('loads references for current language', async () => {
    mockUseI18n.mockReturnValue({ language: 'en' });
    mockGetReferences.mockResolvedValue({ items: [1, 2] });

    renderHook(() => useReferenceState());

    await waitFor(() => {
      expect(mockGetReferences).toHaveBeenCalledWith('en');
      expect(mockSetReference).toHaveBeenCalledWith({ items: [1, 2] });
    });
  });
});
