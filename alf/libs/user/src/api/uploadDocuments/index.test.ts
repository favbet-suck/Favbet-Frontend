import apiRoutes from '../apiRoutes';
import { uploadDocuments } from '.';

describe('libs/user/src/api/uploadDocuments', () => {
  const fakeFile = new File(['dummy content'], 'file1.txt', {
    type: 'text/plain'
  });
  const mockFetchResponseJson = { success: true };
  const mockFetchResponse = {
    ok: true,
    status: 200,
    json: async () => mockFetchResponseJson
  };

  beforeEach(() => {
    (global.fetch as jest.Mock).mockResolvedValue(mockFetchResponse);
  });

  it('should upload documents', async () => {
    await uploadDocuments([fakeFile]);

    const fetchCall = (global.fetch as jest.Mock).mock.calls[0];
    const fetchCallURL = fetchCall[0];

    expect(fetchCallURL).toBe(apiRoutes.uploadDocuments);
  });

  it('should upload documents', async () => {
    const result = await uploadDocuments([fakeFile]);

    expect(result).toEqual(mockFetchResponseJson);
  });

  it('should return error', async () => {
    const localMockFetchResponse = {
      ok: false,
      status: 404
    };

    global.fetch = jest.fn().mockResolvedValueOnce(localMockFetchResponse);

    const result = await uploadDocuments([]);

    expect(result).toEqual({
      type: 'error',
      status: localMockFetchResponse.status
    });
  });
});
