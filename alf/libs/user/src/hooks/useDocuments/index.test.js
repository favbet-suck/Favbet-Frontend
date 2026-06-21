import { act, renderHook } from '@testing-library/react';
import { useDocuments } from './index';

describe('useDocuments', () => {
  const successCallback = jest.fn();
  const errorCallback = jest.fn();
  const data = { id: 1 };
  const error = new Error('Something went wrong');

  it('should call documentsFunc and successCallback when exec and documentsData are true', async () => {
    const documentsFunc = jest.fn().mockResolvedValue();
    const { result } = renderHook(() =>
      useDocuments(documentsFunc, data, successCallback, errorCallback)
    );

    act(() => {
      result.current.setExec(true);
    });

    expect(result.current.isFetching).toBe(true);

    await act(async () => {
      await Promise.resolve();
    });

    expect(documentsFunc).toHaveBeenCalledWith(data);
    expect(successCallback).toHaveBeenCalledWith(data);
    expect(result.current.isFetching).toBe(false);
  });

  it('should call errorCallback when documentsFunc throws an error', async () => {
    const documentsFunc = jest.fn(() => Promise.reject(error));
    const { result } = renderHook(() =>
      useDocuments(documentsFunc, data, successCallback, errorCallback)
    );

    act(() => {
      result.current.setExec(true);
    });

    expect(result.current.isFetching).toBe(true);

    await act(async () => {
      await Promise.resolve();
    });

    expect(documentsFunc).toHaveBeenCalledWith(data);
    expect(errorCallback).toHaveBeenCalledWith(error);
    expect(result.current.isFetching).toBe(false);
  });

  it('should not call documentsFunc when exec is false', async () => {
    const documentsFunc = jest.fn().mockResolvedValue();
    const { result } = renderHook(() =>
      useDocuments(documentsFunc, data, successCallback, errorCallback)
    );

    act(() => {
      result.current.setExec(false);
    });

    expect(result.current.isFetching).toBe(false);
  });
});
