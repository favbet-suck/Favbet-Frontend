import { camelizeKeys } from 'humps';
import { post, validateScheme } from '@namespace/helpers';
import { getABTest } from './index';

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  post: jest.fn(),
  validateScheme: jest.fn()
}));

describe('getABTest', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should fetch AB tests', async () => {
    const mockDeviceId = '550e8400-e29b-41d4-a716-446655440000';
    const mockResponse = {
      status: 'success',
      data: { items: [{ name: 'test', group: 'A' }] }
    };
    const camelizedResponse = {
      status: 'success',
      data: { items: [{ name: 'test', group: 'A' }] }
    };

    (post as jest.Mock).mockResolvedValue(mockResponse);
    (camelizeKeys as jest.Mock).mockReturnValue(camelizedResponse);
    (validateScheme as jest.Mock).mockImplementation(() => {});

    const result = await getABTest(mockDeviceId);

    expect(post).toHaveBeenCalledWith(`/service/segmentation/v3/abtests/get`, {
      device_id: mockDeviceId
    });
    expect(camelizeKeys).toHaveBeenCalledWith(mockResponse);
    expect(validateScheme).toHaveBeenCalledWith(
      expect.anything(),
      camelizedResponse,
      { name: 'getABTest' }
    );
    expect(result).toEqual([{ name: 'test', group: 'A' }]);
  });

  it('should throw error if the request fails', async () => {
    const mockDeviceId = '550e8400-e29b-41d4-a716-446655440000';
    const mockError = new Error('Network error');

    (post as jest.Mock).mockRejectedValue(mockError);
    await expect(getABTest(mockDeviceId)).rejects.toThrow('Network error');
    expect(post).toHaveBeenCalledWith(`/service/segmentation/v3/abtests/get`, {
      device_id: mockDeviceId
    });
    expect(camelizeKeys).not.toHaveBeenCalled();
  });
});
