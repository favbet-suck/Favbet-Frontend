import getOutputBetType from './index';

describe('getOutputBetType', () => {
  it('should return null if result is empty', () => {
    const result = getOutputBetType();
    expect(result).toBeNull();
  });

  it('should return "сasino" if outputBetTypeCode equal 8', () => {
    const result = getOutputBetType(8);
    expect(result).toBe('casino');
  });

  it('should return "sportsCasino" if outputBetTypeCode includes 8', () => {
    const result = getOutputBetType(15);
    expect(result).toBe('sportsCasino');
  });

  it('should return "sports" if outputBetTypeCode includes some betsCodesValues but not 8', () => {
    const result = getOutputBetType(7);
    expect(result).toBe('sports');
  });
});
