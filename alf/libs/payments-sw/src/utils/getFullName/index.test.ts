import { getFullName } from './index';

describe('getFullName', () => {
  it('should concatenate first and last name with a space', () => {
    expect(getFullName('John', 'Doe')).toEqual('John Doe');
  });

  it('should trim extra spaces from first name', () => {
    expect(getFullName('  John', 'Doe')).toEqual('John Doe');
  });

  it('should trim extra spaces from last name', () => {
    expect(getFullName('John', '  Doe  ')).toEqual('John Doe');
  });

  it('should trim spaces from both names', () => {
    expect(getFullName('  John  ', '  Doe  ')).toEqual('John Doe');
  });

  it('should not have leading space when firstName is empty', () => {
    expect(getFullName('', 'Doe')).toEqual('Doe');
  });

  it('should not have trailing space when lastName is empty', () => {
    expect(getFullName('John', '')).toEqual('John');
  });

  it('should not have leading space when firstName contains only spaces', () => {
    expect(getFullName('   ', 'Doe')).toEqual('Doe');
  });

  it('should not have trailing space when lastName contains only spaces', () => {
    expect(getFullName('John', '   ')).toEqual('John');
  });
});
