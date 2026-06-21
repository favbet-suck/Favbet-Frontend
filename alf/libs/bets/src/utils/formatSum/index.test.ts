import { formatSum } from './index';

describe('formatSum', () => {
  it('should return sum_type_up with extracted number when value contains >', () => {
    expect(formatSum('test', '>100')).toEqual({ sum_test_up: 100 });
  });

  it('should return sum_type_lower with extracted number when value contains <', () => {
    expect(formatSum('test', '<50')).toEqual({ sum_test_lower: 50 });
  });

  it('should return sum_type_up with 0 when value is undefined', () => {
    expect(formatSum('test')).toEqual({ sum_test_up: 0 });
  });

  it('should return sum_type_up with 0 when value does not contain < or >', () => {
    expect(formatSum('test', '100')).toEqual({ sum_test_up: 0 });
  });
});
