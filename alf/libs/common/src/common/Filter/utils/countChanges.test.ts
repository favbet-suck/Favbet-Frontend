import type { FilterData } from '../store/types';
import { countChanges } from './countChanges';

describe('countChanges', () => {
  it('should return 0 when there are no changes', () => {
    const data: FilterData = { key1: 'value1', key2: 'value2' };
    const baseData: FilterData = { key1: 'value1', key2: 'value2' };

    expect(countChanges(data, baseData)).toBe(0);
  });

  it('should return the correct count of changed keys', () => {
    const data: FilterData = { key1: 'value1', key2: 'value2' };
    const baseData: FilterData = { key1: 'newValue1', key2: 'value2' };

    expect(countChanges(data, baseData)).toBe(1);
  });

  it('should count changes for multiple keys', () => {
    const data: FilterData = { key1: 'value1', key2: 'value2' };
    const baseData: FilterData = { key1: 'newValue1', key2: 'newValue2' };

    expect(countChanges(data, baseData)).toBe(2);
  });

  it('should ignore keys not present in the evaluated data', () => {
    const data: FilterData = { key1: 'value1' };
    const baseData: FilterData = { key1: 'value1', key2: 'value2' };

    expect(countChanges(data, baseData)).toBe(0);
  });

  it('should ignore keys not present in the base data', () => {
    const data: FilterData = { key1: 'value1', key2: 'value2' };
    const baseData: FilterData = { key1: 'value1' };

    expect(countChanges(data, baseData)).toBe(0);
  });
});
