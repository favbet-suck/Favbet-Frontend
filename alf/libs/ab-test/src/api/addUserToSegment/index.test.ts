import { camelizeKeys } from 'humps';
import { post, validateScheme } from '@namespace/helpers';
import { addUserToSegment } from './index';

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  post: jest.fn(),
  validateScheme: jest.fn()
}));

describe('addUserToSegment', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should add user to segment', async () => {
    const mockSegmentId = 137;
    const mockResponse = { data: {}, status: 'success' };
    const camelizedResponse = { data: {}, status: 'success' };
    (post as jest.Mock).mockResolvedValue(mockResponse);
    (camelizeKeys as jest.Mock).mockReturnValue(camelizedResponse);
    (validateScheme as jest.Mock).mockImplementation(() => {});

    const result = await addUserToSegment(mockSegmentId);
    expect(post).toHaveBeenCalledWith(
      '/service/segmentation/v3/users/create-segment',
      {
        segment_id: mockSegmentId
      }
    );
    expect(camelizeKeys).toHaveBeenCalledWith(mockResponse);
    expect(result).toEqual(mockResponse.data);
  });

  it('should return an empty object if the status is not "success"', async () => {
    const mockSegmentId = 137;
    const mockResponse = { data: {}, status: 'error' };
    const camelizedResponse = { data: {}, status: 'error' };
    (post as jest.Mock).mockResolvedValue(mockResponse);
    (camelizeKeys as jest.Mock).mockReturnValue(camelizedResponse);
    (validateScheme as jest.Mock).mockImplementation(() => {});
    const result = await addUserToSegment(mockSegmentId);

    expect(post).toHaveBeenCalledWith(
      '/service/segmentation/v3/users/create-segment',
      {
        segment_id: mockSegmentId
      }
    );
    expect(camelizeKeys).toHaveBeenCalledWith(mockResponse);
    expect(result).toEqual({});
  });

  it('should return undefined when the request fails', async () => {
    const mockSegmentId = 137;
    const mockError = new Error('Request failed');
    (post as jest.Mock).mockRejectedValue(mockError);
    const result = await addUserToSegment(mockSegmentId);

    expect(post).toHaveBeenCalledWith(
      '/service/segmentation/v3/users/create-segment',
      {
        segment_id: mockSegmentId
      }
    );
    expect(camelizeKeys).not.toHaveBeenCalled();
    expect(result).toBeUndefined();
  });
});
