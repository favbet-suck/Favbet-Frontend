import { BET_TYPES } from '@namespace/bets/src/constants';
import formatVariables from './index';

describe('formatVariables', () => {
  it('should return empty object for undefined betType', () => {
    const result = formatVariables({});
    expect(result).toEqual({});
  });

  it('should return object with count_variants for system betType', () => {
    const countVariants = 'mock';
    const result = formatVariables({
      betType: BET_TYPES.SYSTEM,
      selectedSystems: [countVariants]
    });
    expect(result.count_variants).toEqual(countVariants);
  });

  it('should return object with selected_variants for multisystem betType', () => {
    const result = formatVariables({
      betType: BET_TYPES.MULTI_SYSTEM,
      selectedSystems: []
    });
    expect(result.selected_variants).toEqual([]);
  });
});
