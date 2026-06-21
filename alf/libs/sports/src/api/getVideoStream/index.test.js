import { fetchVideoStream } from './index';

describe('sports/api', () => {
  it('getVideoStream', async () => {
    fetch.mockResponse(JSON.stringify({ logo: { status: 'ok' } }));

    const result = await fetchVideoStream({
      eventId: 0,
      partnerId: 58,
      lang: 'en'
    });
    expect(result.logo.status).toEqual('ok');
  });
});
