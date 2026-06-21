import { renderHook } from '@testing-library/react';
import type { Event } from '../../store/types';
import { useEventLink } from './index';

jest.mock('@namespace/cms', () => ({
  ...jest.requireActual('@namespace/cms'),
  useGeneralRoutes: jest.fn(() => ({
    preMatchEvent: 'pre-match-link',
    liveEvent: 'live-event-link'
  }))
}));

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  useEventFields: jest.fn(() => ({
    inprogress: false,
    serviceId: 1,
    sportId: 101
  })),
  useSportsbookStore: jest.fn(() => ({
    0: [
      { sportId: 101, sportSlug: 'football' },
      { sportId: 102, sportSlug: 'basketball' }
    ],
    1: [
      { sportId: 101, sportSlug: 'football' },
      { sportId: 102, sportSlug: 'basketball' }
    ]
  })),
  useTopPreMatchEventFields: jest.fn(() => ({
    inprogress: true,
    serviceId: 1,
    sportId: 102
  }))
}));

describe('useEventLink', () => {
  it('should return live event link for in-progress event', () => {
    const { result } = renderHook(() =>
      useEventLink({
        eventId: 1001,
        isTopEvents: false,
        event: {
          eventId: 1001,
          inprogress: true,
          serviceId: 1,
          sportId: 101
        } as Event
      })
    );

    expect(result.current).toBe('live-event-link/football/1001');
  });

  it('should return pre-match event link for non-in-progress event', () => {
    const { result } = renderHook(() =>
      useEventLink({
        eventId: 1002,
        isTopEvents: false,
        event: {
          eventId: 1002,
          inprogress: false,
          serviceId: 0,
          sportId: 101
        } as Event
      })
    );

    expect(result.current).toBe('pre-match-link/football/1002');
  });

  it('should use top pre-match event fields for top events', () => {
    const { result } = renderHook(() =>
      useEventLink({
        eventId: 1004,
        isTopEvents: true,
        event: {
          eventId: 1004,
          inprogress: false,
          serviceId: 1,
          sportId: 102
        } as Event
      })
    );

    expect(result.current).toBe('live-event-link/basketball/1004');
  });

  it('should return an empty string if sportId is not found', () => {
    const { result } = renderHook(() =>
      useEventLink({
        eventId: 1005,
        isTopEvents: false,
        event: {
          eventId: 1005,
          inprogress: true,
          serviceId: 1,
          sportId: 1255
        } as Event
      })
    );

    expect(result.current).toBe('');
  });
});
