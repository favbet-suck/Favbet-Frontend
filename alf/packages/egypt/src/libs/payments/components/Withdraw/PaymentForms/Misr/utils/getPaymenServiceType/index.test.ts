import { getKeyByServiceId } from '@namespace/payments-sw';
import { getPaymenServiceType } from './index';

jest.mock('@namespace/payments-sw', () => ({
  getKeyByServiceId: jest.fn()
}));

describe('getPaymenServiceType', () => {
  it('returns "IBAN" when service type is MISR_IBAN', () => {
    jest.mocked(getKeyByServiceId).mockReturnValue('MISR_IBAN');

    expect(getPaymenServiceType(111)).toEqual('IBAN');
  });

  it('returns "bankCard" when service type is MISR_BANK_CARD', () => {
    jest.mocked(getKeyByServiceId).mockReturnValue('MISR_BANK_CARD');

    expect(getPaymenServiceType(222)).toEqual('bankCard');
  });

  it('returns "phone" when service type is MISR_PHONE', () => {
    jest.mocked(getKeyByServiceId).mockReturnValue('MISR_PHONE');

    expect(getPaymenServiceType(333)).toEqual('phone');
  });

  it('returns undefined for unhandled service type', () => {
    jest.mocked(getKeyByServiceId).mockReturnValue('CORVUS_PAY');

    expect(getPaymenServiceType(444)).not.toBeDefined();
  });
});
