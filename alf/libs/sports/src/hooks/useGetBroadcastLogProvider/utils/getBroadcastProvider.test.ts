import type { BroadcastProviderPatterns } from '../types';
import { getBroadcastProvider } from './getBroadcastProvider';

const mockPatterns: BroadcastProviderPatterns = {
  broadcast: {
    Sportradar: ['4'],
    Infront: ['23']
  },
  eventBroadcastUrl: {
    Twitch: ['twitch'],
    YouTube: ['youtube', 'youtu.be']
  },
  eventTv: {
    FavTV: true
  }
};

describe('getBroadcastProvider', () => {
  it('should return provider name if matched', () => {
    const result = getBroadcastProvider(mockPatterns, {
      broadcast: '4:123456789'
    });

    expect(result).toEqual('broadcast:Sportradar');
  });

  describe('provider order', () => {
    it('should return provider name from "broadcast" field first', () => {
      const result = getBroadcastProvider(mockPatterns, {
        broadcast: '4:123456789',
        eventBroadcastUrl: 'https://twitch.tv/?qwe=asd',
        eventTv: {}
      });

      expect(result).toEqual('broadcast:Sportradar');
    });

    it('should return provider from "eventBroadcastUrl" if previous data is empty', () => {
      const result = getBroadcastProvider(mockPatterns, {
        broadcast: null,
        eventBroadcastUrl: 'https://twitch.tv/?qwe=asd',
        eventTv: {}
      });

      expect(result).toEqual('eventBroadcastUrl:Twitch');
    });

    it('should return provider from "eventBroadcastUrl" if previous pattern is empty', () => {
      const result = getBroadcastProvider(
        {
          eventBroadcastUrl: {
            Twitch: ['twitch'],
            YouTube: ['youtube', 'youtu.be']
          },
          eventTv: {
            FavTV: true
          }
        },
        {
          broadcast: '4:123456789',
          eventBroadcastUrl: 'https://twitch.tv/?qwe=asd',
          eventTv: {}
        }
      );

      expect(result).toEqual('eventBroadcastUrl:Twitch');
    });

    it('should return provider from "eventTv" if previous pattern is empty', () => {
      const result = getBroadcastProvider(mockPatterns, {
        broadcast: null,
        eventBroadcastUrl: null,
        eventTv: {}
      });

      expect(result).toEqual('eventTv:FavTV');
    });
  });

  describe('unknown: handle unmatched cases', () => {
    it.each([
      ['broadcast', '88:123456789'],
      ['eventBroadcastUrl', 'https://vimeo.com/?qwe=asd']
    ])(
      'should return %s:unknown if broadcast data did not match',
      (fieldName: string, broadcastData: string | null) => {
        const result = getBroadcastProvider(mockPatterns, {
          [fieldName]: broadcastData
        });

        expect(result).toBe(`${fieldName}:unknown`);
      }
    );

    it('should return unknown:unknown if eventTv did not match', () => {
      const result = getBroadcastProvider(mockPatterns, {});

      expect(result).toBe(`unknown:unknown`);
    });
  });
});
