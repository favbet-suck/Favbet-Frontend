import { formatIban } from './index';

describe('formatIban', () => {
  it('should correctly format a standard Egyptian IBAN with 29 symbols', () => {
    const iban = 'EG840020122200001222222222222';

    expect(formatIban(iban)).toEqual('EG 84 0020 1222 00001222222222222');
  });

  it('should format a shorter (Netherlands) IBAN without errors', () => {
    const iban = 'NL50RABO6434209169';

    expect(formatIban(iban)).toEqual('NL 50 RABO 6434 209169');
  });

  it('should return the original string if IBAN is too short', () => {
    const iban = 'EG201';

    expect(formatIban(iban)).toEqual('EG201');
  });
});
