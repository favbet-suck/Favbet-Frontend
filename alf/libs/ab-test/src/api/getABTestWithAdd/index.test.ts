import { camelizeKeys } from 'humps';
import { post, validateScheme } from '@namespace/helpers';
import { getABTestWithAdd } from './index';

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  post: jest.fn(),
  validateScheme: jest.fn()
}));

describe('getABTestWithAdd', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
  const mockDeviceId = '550e8400-e29b-41d4-a716-446655440000';
  const mockTests = [
    { name: 'abtest-open-lobby', isAddOnPageInit: false },
    { name: 'abtest-nav-menu', isAddOnPageInit: true }
  ];
  const mockResponse = {
    status: 'success',
    data: {
      items: [
        {
          name: 'ab-test-open-lobby',
          group: 'ab_group_4'
        }
      ]
    }
  };
  const camelizedResponse = {
    status: 'success',
    data: {
      items: [
        {
          name: 'ab-test-open-lobby',
          group: 'ab_group_4'
        }
      ]
    }
  };
  const mockResult = [{ name: 'ab-test-open-lobby', group: 'ab_group_4' }];
  const mockError = new Error('error');

  it('should fetch AB tests', async () => {
    (post as jest.Mock).mockResolvedValue(mockResponse);
    (camelizeKeys as jest.Mock).mockReturnValue(camelizedResponse);
    (validateScheme as jest.Mock).mockImplementation(() => {});
    const result = await getABTestWithAdd(mockDeviceId, mockTests);

    expect(post).toHaveBeenCalledWith(`/service/segmentation/v3/abtests/get`, {
      device_id: mockDeviceId,
      add_to: mockTests
    });
    expect(camelizeKeys).toHaveBeenCalledWith(mockResponse);
    expect(result).toEqual(mockResult);
  });

  it('should return error if the request fail', async () => {
    (post as jest.Mock).mockRejectedValue(mockError);
    (validateScheme as jest.Mock).mockImplementation(() => {});

    await expect(getABTestWithAdd(mockDeviceId, mockTests)).rejects.toThrow(
      'error'
    );

    expect(post).toHaveBeenCalledWith(`/service/segmentation/v3/abtests/get`, {
      device_id: mockDeviceId,
      add_to: mockTests
    });
    expect(camelizeKeys).not.toHaveBeenCalled();
  });
});
