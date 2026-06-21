import { camelizeKeys } from 'humps';
import { post, validateScheme } from '@namespace/helpers';
import { addParticipantABTest } from './index';

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  post: jest.fn(),
  validateScheme: jest.fn()
}));

describe('addParticipantABTest', () => {
  const mockDeviceId = '231241412';
  const mockAbTestName = 'ab-test-lobby';
  const mockResponse = { data: 'response' };
  const mockCamelizedResponse = { data: 'camelizedResponse' };
  const mockError = new Error('error');

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should call post with the correct URL and payload', async () => {
    (post as jest.Mock).mockResolvedValue(mockResponse);
    (camelizeKeys as jest.Mock).mockReturnValue(mockCamelizedResponse);
    (validateScheme as jest.Mock).mockImplementation(() => {});

    const result = await addParticipantABTest(mockDeviceId, mockAbTestName);

    expect(post).toHaveBeenCalledWith(
      `/service/segmentation/v3/abtests/add-participant`,
      {
        device_id: mockDeviceId,
        name: mockAbTestName
      }
    );
    expect(camelizeKeys).toHaveBeenCalledWith(mockResponse);
    expect(validateScheme).toHaveBeenCalledWith(
      expect.anything(),
      mockCamelizedResponse,
      { name: 'addParticipantABTest' }
    );
    expect(result).toEqual(mockCamelizedResponse);
  });

  it('should handle errors from post', async () => {
    (post as jest.Mock).mockRejectedValue(mockError);

    await expect(
      addParticipantABTest(mockDeviceId, mockAbTestName)
    ).rejects.toThrow('error');
    expect(post).toHaveBeenCalledWith(
      `/service/segmentation/v3/abtests/add-participant`,
      {
        device_id: mockDeviceId,
        name: mockAbTestName
      }
    );
    expect(camelizeKeys).not.toHaveBeenCalled();
    expect(validateScheme).not.toHaveBeenCalled();
  });
});
