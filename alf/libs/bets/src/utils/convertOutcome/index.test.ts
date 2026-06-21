import { convertOutcome } from './index';

describe('bets/utils', () => {
  it('convertOutcome with coefficient=0 should return null', async () => {
    const result = convertOutcome(0);
    expect(result).toEqual(null);
  });

  it('convertOutcome with coefficient, marketId = 0 and empty metric should return decimal coefficient', async () => {
    const result = convertOutcome(33, 0, '');
    expect(result).toEqual('33.00');
  });

  it('convertOutcome with coefficient, marketId = 0 and empty metric should return decimal coefficient', async () => {
    const result = convertOutcome(133, 0, '');
    expect(result).toEqual(133);
  });

  it('convertOutcome with coefficient, marketId = 50 and empty metric should return decimal coefficient', async () => {
    const result = convertOutcome(33, 50, '');
    expect(result).toEqual('33.00');
  });

  it('convertOutcome with coefficient, marketId = 50 and metric=hongkong should return decimal coefficient', async () => {
    const result = convertOutcome(150, 50, 'hongkong');
    expect(result).toEqual(149);
  });

  it('convertOutcome with coefficient, marketId = 50 and metric=hongkong should return decimal coefficient', async () => {
    const result = convertOutcome(15, 50, 'hongkong');
    expect(result).toEqual('14.00');
  });

  it('convertOutcome with coefficient, marketId = 50 and metric=malay should return decimal coefficient', async () => {
    const result = convertOutcome(1.5, 50, 'malay');
    expect(result).toEqual('0.50');
  });

  it('convertOutcome with coefficient, marketId = 50 and metric=malay should return decimal coefficient', async () => {
    const result = convertOutcome(15, 50, 'malay');
    expect(result).toEqual('-0.07');
  });
});
