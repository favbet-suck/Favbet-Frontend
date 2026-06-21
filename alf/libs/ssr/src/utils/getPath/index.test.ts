import { getPath } from './index';

describe('getPath', () => {
  it('should remove language from pathname and trim trailing slash', () => {
    const result = getPath('/en/sports/sport/soccer/');

    expect(result).toBe('/sports/sport/soccer');
  });

  it("should return the path unchanged if there's no language and no trailing slash", () => {
    const result = getPath('/sports/sport/soccer');

    expect(result).toBe('/sports/sport/soccer');
  });

  it('should handle root path correctly', () => {
    const result = getPath('/en/');

    expect(result).toBe('');
  });
});
