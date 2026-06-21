import { renderHook } from '@testing-library/react';
import {
  bulletSend,
  bulletSubscribe,
  bulletUnsubscribe
} from '@namespace/socket';
import * as sportsbookStore from '../../store';
import { useLineBullet } from './index';
import { buildLineRequest } from './utils';

jest.mock('../../store');
jest.mock('@namespace/socket', () => ({
  ...jest.requireActual('@namespace/socket'),
  bulletSubscribe: jest.fn(),
  bulletUnsubscribe: jest.fn(),
  bulletSend: jest.fn()
}));
jest.mock('./utils');

describe('useLineBullet', () => {
  it('should subscribe to line-bullet-subscribe when request is set', () => {
    (
      sportsbookStore.useSportsbookStore as unknown as jest.Mock
    ).mockReturnValue({
      lines: {},
      events: {},
      sportsBookHash: ['liveHashMock', 'hashMock']
    });

    (buildLineRequest as jest.Mock).mockReturnValue('mockRequest');

    const { rerender } = renderHook(() => useLineBullet());

    rerender();

    expect(bulletSubscribe).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'line-bullet-subscribe',
        message: 'mockRequest'
      })
    );
  });

  it('should unsubscribe to line-bullet-subscribe when component unmounts', () => {
    const { unmount } = renderHook(() => useLineBullet());

    expect(bulletUnsubscribe).not.toHaveBeenCalledWith('line-bullet-subscribe');

    unmount();

    expect(bulletUnsubscribe).toHaveBeenCalledWith('line-bullet-subscribe');
  });

  it('should send a message with subscribe_multiline before unsubscribing to line-bullet on unmount', () => {
    const { unmount } = renderHook(() => useLineBullet());

    unmount();

    expect(bulletSend).toHaveBeenCalledWith({ subscribe_multiline: [] });
  });

  it('should update the message string and request when hash and liveHash change', () => {
    const mockLines = {
      line1: {
        eventsIds: ['event1'],
        eventsMarketsIds: { event1: ['market1'] }
      }
    };
    (
      sportsbookStore.useSportsbookStore as unknown as jest.Mock
    ).mockReturnValue({
      lines: mockLines,
      events: { event1: {} },
      sportsBookHash: ['liveHashMock', 'hashMock']
    });

    const { rerender } = renderHook(() => useLineBullet());

    expect(buildLineRequest).toHaveBeenCalledWith({
      hash: 'hashMock',
      liveHash: 'liveHashMock',
      events: { event1: {} },
      allMarketsByEventIds: {
        event1: ['market1']
      }
    });

    expect(bulletSubscribe).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'line-bullet-subscribe',
        message: 'mockRequest'
      })
    );

    rerender();
  });
});
