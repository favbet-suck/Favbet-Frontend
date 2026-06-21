import { getGamesPerRowByScreenSize } from '.';

describe('getGamesPerRowByScreenSize', () => {
  it('should return 8 when screen size is greater than 1751', () => {
    expect(getGamesPerRowByScreenSize({ screenSize: 1800 })).toBe(8);
  });

  it('should return 7 when screen size is between 1384 and 1751', () => {
    expect(getGamesPerRowByScreenSize({ screenSize: 1500 })).toBe(7);
  });

  it('should return 6 when screen size is between 1125 and 1384', () => {
    expect(getGamesPerRowByScreenSize({ screenSize: 1200 })).toBe(6);
  });

  it('should return 5 when screen size is between 898 and 1125', () => {
    expect(getGamesPerRowByScreenSize({ screenSize: 1000 })).toBe(5);
  });

  it('should return 4 when screen size is between 723 and 898', () => {
    expect(getGamesPerRowByScreenSize({ screenSize: 850 })).toBe(4);
  });

  it('should return 3 when screen size is between 491 and 723', () => {
    expect(getGamesPerRowByScreenSize({ screenSize: 700 })).toBe(3);
  });

  it('should return 2 when screen size is less than or equal to TWO_GAMES_PER_ROW_BREAKPOINT (491px)', () => {
    expect(getGamesPerRowByScreenSize({ screenSize: 400 })).toBe(2);
  });

  it('should return 12 if areGamesScrollable is true', () => {
    expect(
      getGamesPerRowByScreenSize({ screenSize: 400, areGamesScrollable: true })
    ).toBe(12);
  });
});
