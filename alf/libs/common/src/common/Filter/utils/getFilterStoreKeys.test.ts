import type { FilterConfig, FilterOption } from '../types';
import { getFilterStoreKeys } from './getFilterStoreKeys';

const options: FilterOption[] = [];
const label = '';

describe('getFilterStoreKeys', () => {
  it('should return unique keys including expanded date-related keys when "dateOptionId" is present', () => {
    const filterConfig: FilterConfig = [
      { key: 'dateOptionId', options, label },
      { key: 'categoryId', options, label }
    ];

    const result = getFilterStoreKeys(filterConfig);

    expect(result).toEqual([
      'dateOptionId',
      'startDate',
      'endDate',
      'categoryId'
    ]);
  });

  it('should return unique keys without expanding when "dateOptionId" is not present', () => {
    const filterConfig: FilterConfig = [
      { key: 'categoryId', options, label },
      { key: 'statusId', options, label },
      { key: 'categoryId', options, label }
    ];

    const result = getFilterStoreKeys(filterConfig);

    expect(result).toEqual(['categoryId', 'statusId']);
  });

  it('should return unique keys when "dateOptionId" is expanded and expanded keys were already present', () => {
    const filterConfig: FilterConfig = [
      { key: 'dateOptionId', options, label },
      { key: 'endDate', options, label },
      { key: 'categoryId', options, label }
    ];

    const result = getFilterStoreKeys(filterConfig);

    expect(result).toEqual([
      'dateOptionId',
      'startDate',
      'endDate',
      'categoryId'
    ]);
  });

  it('should handle an empty filterConfig and return an empty array', () => {
    const filterConfig: FilterConfig = [];

    const result = getFilterStoreKeys(filterConfig);

    expect(result).toEqual([]);
  });

  it('should work correctly when "dateOptionId" is the only key', () => {
    const filterConfig: FilterConfig = [
      { key: 'dateOptionId', options, label }
    ];

    const result = getFilterStoreKeys(filterConfig);

    expect(result).toEqual(['dateOptionId', 'startDate', 'endDate']);
  });
});
