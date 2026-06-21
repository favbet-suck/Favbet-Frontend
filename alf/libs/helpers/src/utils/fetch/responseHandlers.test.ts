import { camelizeKeys } from 'humps';
import {
  bettorrentResponseHandler,
  defaultResponseHandler,
  ihubResponseHandler
} from './responseHandlers';

jest.mock('humps');

describe('Response Handlers', () => {
  const mockResponse = { success: true };
  const responseWithError = { error: 'Error' };
  const responseWithErrorCode = { errorCode: 'Error' };
  const resolveMock = jest.fn();
  const rejectMock = jest.fn();

  describe('defaultResponseHandler', () => {
    it('resolves with no error in response', async () => {
      await defaultResponseHandler(mockResponse, resolveMock, rejectMock);

      expect(resolveMock).toHaveBeenCalledWith(mockResponse);
      expect(rejectMock).not.toHaveBeenCalled();
    });

    it('rejects with error in response', async () => {
      await defaultResponseHandler(responseWithError, resolveMock, rejectMock);

      expect(resolveMock).not.toHaveBeenCalled();
      expect(rejectMock).toHaveBeenCalledWith(camelizeKeys(responseWithError));
    });

    it('rejects in case of error_code in response', async () => {
      await defaultResponseHandler(
        responseWithErrorCode,
        resolveMock,
        rejectMock
      );

      expect(rejectMock).toHaveBeenCalled();
    });
  });

  describe('ihubResponseHandler', () => {
    it('resolves with no error in response', async () => {
      await ihubResponseHandler(mockResponse, resolveMock, rejectMock);

      expect(resolveMock).toHaveBeenCalledWith(mockResponse);
      expect(rejectMock).not.toHaveBeenCalled();
    });

    it('rejects with error in response', async () => {
      await ihubResponseHandler(responseWithError, resolveMock, rejectMock);

      expect(resolveMock).not.toHaveBeenCalled();
      expect(rejectMock).toHaveBeenCalledWith(camelizeKeys(responseWithError));
    });
  });

  describe('bettorrentResponseHandler', () => {
    it('resolves with no error in response', async () => {
      await bettorrentResponseHandler(mockResponse, resolveMock, rejectMock);

      expect(resolveMock).toHaveBeenCalledWith(mockResponse);
      expect(rejectMock).not.toHaveBeenCalled();
    });

    it('rejects with error in response', async () => {
      await bettorrentResponseHandler(
        responseWithError,
        resolveMock,
        rejectMock
      );

      expect(resolveMock).not.toHaveBeenCalled();
      expect(rejectMock).toHaveBeenCalledWith(camelizeKeys(responseWithError));
    });
  });
});
