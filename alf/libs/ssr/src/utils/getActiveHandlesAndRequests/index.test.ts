import { getActiveHandlesAndRequests } from './index';

describe('getActiveHandlesAndRequests', () => {
  it('should return a string with active handles and requests', () => {
    const mockHandlesLength = 5;
    const mockRequestsLength = 3;
    // eslint-disable-next-line no-underscore-dangle
    process._getActiveHandles = () => new Array(mockHandlesLength);
    // eslint-disable-next-line no-underscore-dangle
    process._getActiveRequests = () => new Array(mockRequestsLength);

    const result = getActiveHandlesAndRequests();

    expect(result).toBe(
      `activeHandles: ${mockHandlesLength}, activeRequests: ${mockRequestsLength}`
    );
  });
});
