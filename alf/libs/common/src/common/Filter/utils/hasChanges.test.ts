import type { FilterData } from '../store/types';
import { hasChanges } from './hasChanges';

describe('hasChanges', () => {
  it('should return true if there are changes between data and baseData', () => {
    const data: FilterData = { key1: 'value1', key2: 'value2' };
    const baseData: FilterData = { key1: 'value1', key2: 'changedValue' };

    expect(hasChanges(data, baseData)).toBe(true);
  });

  it('should return false if there are no changes between data and baseData', () => {
    const data: FilterData = { key1: 'value1', key2: 'value2' };
    const baseData: FilterData = { key1: 'value1', key2: 'value2' };

    expect(hasChanges(data, baseData)).toBe(false);
  });

  it('should return false if baseData contains keys not present in data', () => {
    const data: FilterData = { key1: 'value1' };
    const baseData: FilterData = { key1: 'value1', key2: 'value2' };

    expect(hasChanges(data, baseData)).toBe(false);
  });

  it('should return false if data contains keys not present in baseData', () => {
    const data: FilterData = { key1: 'value1', key2: 'value2' };
    const baseData: FilterData = { key1: 'value1' };

    expect(hasChanges(data, baseData)).toBe(false);
  });

  it('should return false if both data and baseData are empty objects', () => {
    const data: FilterData = {};
    const baseData: FilterData = {};

    expect(hasChanges(data, baseData)).toBe(false);
  });
});
