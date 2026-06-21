import { renderHook } from '@testing-library/react';
import { saveDocuments } from '../../api';
import { useDocuments } from '../useDocuments';
import { useSaveDocuments } from './index';

jest.mock('../../api', () => ({
  saveDocuments: jest.fn()
}));

jest.mock('../useDocuments', () => ({
  useDocuments: jest.fn()
}));

describe('useSaveDocuments', () => {
  it('should call useDocuments', () => {
    const data = { documentId: 1, title: 'Example Document' };
    const successCallback = jest.fn();
    const errorCallback = jest.fn();

    renderHook(() => useSaveDocuments(data, successCallback, errorCallback));

    expect(useDocuments).toHaveBeenCalledWith(
      saveDocuments,
      data,
      successCallback,
      errorCallback
    );
  });
});
