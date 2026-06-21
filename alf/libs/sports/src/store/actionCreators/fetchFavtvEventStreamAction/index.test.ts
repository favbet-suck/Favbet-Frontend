import { act } from '@testing-library/react';
import { fetchVideoStream } from '../../../api/getVideoStream';
import { lang } from '../../../mocks';
import { sportsbookActions } from '../../actions';
import { useSportsbookStore } from '../../store';

const { FETCH_FAVTV_EVENT_STREAM } = sportsbookActions;

jest.mock('../../../api/getVideoStream', () => ({
  fetchVideoStream: jest.fn().mockReturnValue({
    logo: {
      status: 'ok',
      file: 'https://evp6.dpl-streaming.com/logo/korona-tv-new.png'
    },
    provider: 'YouTube',
    stream:
      'https://evp6.dpl-streaming.com/hls/5cb2cdb8fc13659c5cf3850f16c4a083.m3u8'
  })
}));

describe('FETCH_FAVTV_EVENT_STREAM', () => {
  it('should call get video stream api', async () => {
    await act(() =>
      FETCH_FAVTV_EVENT_STREAM({
        eventId: 36986504,
        partnerId: 58,
        lang
      })
    );

    expect(fetchVideoStream).toHaveBeenCalledWith(36986504, 58, lang);
  });

  it('state should be updated after fetching', async () => {
    await act(() =>
      FETCH_FAVTV_EVENT_STREAM({
        eventId: 36986504,
        partnerId: 58,
        lang
      })
    );

    expect(useSportsbookStore.getState().events).toStrictEqual({
      36986504: {
        streamUrl:
          'https://evp6.dpl-streaming.com/hls/5cb2cdb8fc13659c5cf3850f16c4a083.m3u8',
        provider: 'YouTube'
      }
    });
  });
});
