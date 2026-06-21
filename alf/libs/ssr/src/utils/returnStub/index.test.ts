import { Response } from 'express';
import { Markup } from '../../types/types';
import { returnStub } from './index';

describe('returnStub', () => {
  let res: Response;
  let statusMock: jest.Mock;
  let sendMock: jest.Mock;
  let endMock: jest.Mock;
  let headerMock: jest.Mock;

  beforeEach(() => {
    statusMock = jest.fn().mockReturnThis();
    sendMock = jest.fn().mockReturnThis();
    endMock = jest.fn().mockReturnThis();
    headerMock = jest.fn().mockReturnThis();

    res = {
      status: statusMock,
      send: sendMock,
      end: endMock,
      header: headerMock
    } as unknown as Response;
  });

  it('should set Cache-Control header', () => {
    returnStub(res, 'markup' as Markup);
    expect(headerMock).toHaveBeenCalledWith(
      'Cache-Control',
      'no-cache, no-store, must-revalidate'
    );
  });

  it('should return 500 and send markup when IS_LOCALHOST is true', () => {
    global.IS_LOCALHOST = true;
    returnStub(res, 'markup' as Markup);
    expect(statusMock).toHaveBeenCalledWith(500);
    expect(sendMock).toHaveBeenCalledWith('markup');
  });

  it('should return 501 and end response when IS_LOCALHOST is false', () => {
    global.IS_LOCALHOST = false;
    returnStub(res, 'markup' as Markup);
    expect(statusMock).toHaveBeenCalledWith(501);
    expect(endMock).toHaveBeenCalled();
  });
});
