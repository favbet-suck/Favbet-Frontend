import { JackpotsType } from '../../types';
import { getInHouseJackpotsOrder } from '.';

describe('getInHouseJackpotsOrder', () => {
  it('should return jackpot types sorted by order in descending order', () => {
    const jackpots = {
      major: { order: 2 },
      mega: { order: 4 },
      mini: { order: 1 },
      minor: { order: 3 }
    };

    const result = getInHouseJackpotsOrder(jackpots as JackpotsType);

    expect(result).toEqual(['mega', 'minor', 'major', 'mini']);
  });
  it('should return an empty array when the input is an empty object', () => {
    const result = getInHouseJackpotsOrder({} as JackpotsType);
    expect(result).toEqual([]);
  });
});
