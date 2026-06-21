import { camelizeKeys } from 'humps';
import { post, validateScheme } from '@namespace/helpers';
import { getSegmentsList } from './index';

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  post: jest.fn(),
  validateScheme: jest.fn()
}));

describe('getSegmentsList', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should fetch segments list', async () => {
    const mockResponse = {
      data: ['segmentA', 'segmentB'],
      status: 'success'
    };
    const camelizedResponse = {
      data: ['segmentA', 'segmentB'],
      status: 'success'
    };
    (post as jest.Mock).mockResolvedValue(mockResponse);
    (camelizeKeys as jest.Mock).mockReturnValue(camelizedResponse);
    (validateScheme as jest.Mock).mockImplementation(() => {});
    const result = await getSegmentsList();

    expect(post).toHaveBeenCalledWith(
      '/service/segmentation/v3/users/get-segments',
      {}
    );
    expect(camelizeKeys).toHaveBeenCalledWith(mockResponse);
    expect(result).toEqual(mockResponse.data);
  });

  it('should return an empty object when status is not "success"', async () => {
    const mockResponse = { data: { key: 'test' }, status: 'failure' };
    const camelizedResponse = { status: 'failure', data: {} };
    (post as jest.Mock).mockResolvedValue(mockResponse);
    (camelizeKeys as jest.Mock).mockReturnValue(camelizedResponse);
    (validateScheme as jest.Mock).mockImplementation(() => {});
    const result = await getSegmentsList();

    expect(post).toHaveBeenCalledWith(
      '/service/segmentation/v3/users/get-segments',
      {}
    );
    expect(camelizeKeys).toHaveBeenCalledWith(mockResponse);
    expect(result).toEqual({});
  });

  it('should return undefined when the request fail', async () => {
    const mockError = new Error('error');
    (post as jest.Mock).mockRejectedValue(mockError);

    const result = await getSegmentsList();

    expect(post).toHaveBeenCalledWith(
      '/service/segmentation/v3/users/get-segments',
      {}
    );
    expect(camelizeKeys).not.toHaveBeenCalled();
    expect(result).toBeUndefined();
  });
});
