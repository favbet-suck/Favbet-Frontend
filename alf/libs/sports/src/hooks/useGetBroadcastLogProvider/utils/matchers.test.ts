import { MATCHERS } from './matchers';

describe('MATCHERS', () => {
  describe('broadcast: should check if a string starts with pattern followed by a colon', () => {
    it.each([
      ['34:657567657', '34', true],
      ['34657567657', '34', false],
      ['4:34657567657', '34', false]
    ])('%s, %s, %s', (data: string, pattern: string, match: boolean) => {
      const result = MATCHERS.broadcast(data)(pattern);

      expect(result).toBe(match);
    });
  });

  describe('eventBroadcastUrl: should check string for pattern inclusion', () => {
    it.each([
      ['https://twitch.tv/?qwe=asd', 'twitch', true],
      ['https://twitch.tv/?qwe=asd', 'twitch.tv', true],
      ['https://twitch.tv/?qwe=asd', 'TWITCH', false],
      ['https://twitch.tv/?qwe=asd', 'youtube', false]
    ])('%s, %s, %s', (data: string, pattern: string, match: boolean) => {
      const result = MATCHERS.eventBroadcastUrl(data)(pattern);

      expect(result).toBe(match);
    });
  });

  describe('eventTv: should check if eventTv exists and pattern is enabled', () => {
    it.each([
      [{}, true, true],
      [null, true, false],
      [{}, false, false]
    ])('%s, %s, %s', (data: unknown, pattern: boolean, match: boolean) => {
      const result = MATCHERS.eventTv(data)(pattern);

      expect(result).toBe(match);
    });
  });
});
