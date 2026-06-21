import { secondsToTime } from './secondsToTime';

describe('secondsToTime', () => {
  it('should return zero time for null input', () => {
    expect(secondsToTime(null)).toBe('0:00');
  });

  it('should return zero time for NaN input', () => {
    expect(secondsToTime(NaN)).toBe('0:00');
  });

  it('should return zero time for zero seconds', () => {
    expect(secondsToTime(0)).toBe('0:00');
  });

  it('should return zero time for negative seconds', () => {
    expect(secondsToTime(-60)).toBe('0:00');
  });

  it('should correctly format seconds less than a minute', () => {
    expect(secondsToTime(45)).toBe('0:45');
  });

  it('should correctly format seconds more than a minute', () => {
    expect(secondsToTime(90)).toBe('1:30');
  });

  it('should correctly format multiple minutes', () => {
    expect(secondsToTime(185)).toBe('3:05');
  });

  it('should correctly format more than 10 minutes', () => {
    expect(secondsToTime(785)).toBe('13:05');
  });

  it('should correctly format more than 60 minutes', () => {
    expect(secondsToTime(3785)).toBe('63:05');
  });

  it('should correctly format more than 100 minutes', () => {
    expect(secondsToTime(6785)).toBe('113:05');
  });
});
