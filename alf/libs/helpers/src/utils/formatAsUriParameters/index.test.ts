import formatAsUriParameters from './index';

describe('results/utils', () => {
  const data1 = { username: 'betaccount1@i.ua', password: 'cassius' };
  const data2 = {
    user_id: 1368059,
    type: 'RealMoney',
    filter: 'UserActionRequired'
  };
  const data3 = {
    lang: 'ru',
    snippetIds: [
      'footer-help-1',
      'footer-clubs-1',
      'footer-socials-1',
      'footer-info-1',
      'footer-help-1',
      'footer-clubs-1',
      'footer-socials-1',
      'footer-info-1'
    ]
  };
  const result1 = 'username=betaccount1%40i.ua&password=cassius';
  const result2 = 'user_id=1368059&type=RealMoney&filter=UserActionRequired';
  const result3 =
    'lang=ru&snippetIds=footer-help-1&snippetIds=footer-clubs-1&snippetIds=footer-socials-1&snippetIds=footer-info-1&snippetIds=footer-help-1&snippetIds=footer-clubs-1&snippetIds=footer-socials-1&snippetIds=footer-info-1';

  it('check return value', () => {
    expect(formatAsUriParameters(data1)).toBe(result1);
  });

  it('check return value', () => {
    expect(formatAsUriParameters(data2)).toBe(result2);
  });

  it('check return value', () => {
    expect(formatAsUriParameters(data3)).toBe(result3);
  });

  it('check typeof of return value', () => {
    expect(typeof formatAsUriParameters(data1)).toBe('string');
  });
});
