import { isMatchTime } from './isMatchTime';

describe('isMatchTime', () => {
  const { now } = Date;

  beforeAll(() => {
    Date.now = jest.fn(() => 2000000000000);
  });

  afterAll(() => {
    Date.now = now;
  });

  it('returns true when both startTime and endTime are null', () => {
    expect(isMatchTime(null, null)).toEqual(true);
  });

  it('returns false when startTime is in the future', () => {
    expect(isMatchTime(3000000000, null)).toEqual(false);
  });

  it('returns false when endTime is in the past', () => {
    expect(isMatchTime(null, 1000000000)).toEqual(false);
  });

  it('returns true when current time is between startTime and endTime', () => {
    expect(isMatchTime(1000000000, 3000000000)).toEqual(true);
  });

  it('returns true when current time equals startTime', () => {
    expect(isMatchTime(2000000000, 3000000000)).toEqual(true);
  });

  it('returns true when current time equals endTime', () => {
    expect(isMatchTime(1000000000, 2000000000)).toEqual(true);
  });

  it('returns true when only startTime is provided, and current time is after startTime', () => {
    expect(isMatchTime(1000000000, null)).toEqual(true);
  });

  it('returns true when only endTime is provided, and current time is before endTime', () => {
    expect(isMatchTime(null, 3000000000)).toEqual(true);
  });

  it('returns false when current time is outside the range defined by startTime and endTime', () => {
    expect(isMatchTime(3000000000, 4000000000)).toEqual(false);
  });
});
