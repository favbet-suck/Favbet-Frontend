import fileSizeFormat from './index';

describe('helpers/utils/fileSizeFormat', () => {
  it('fileSizeFormat, check return value in "B', () => {
    expect(fileSizeFormat(10)).toBe('10  B');
  });

  it('fileSizeFormat, check return value in "kB', () => {
    expect(fileSizeFormat(10000)).toBe('10  kB');
  });

  it('fileSizeFormat, check return value in "MB', () => {
    expect(fileSizeFormat(1000000)).toBe('1  MB');
  });
});
