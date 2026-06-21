import { getModalTitle } from './index';

describe('getModalTitle', () => {
  it('returns correct title when type is IBAN', () => {
    expect(getModalTitle('IBAN')).toEqual('web.balance.popup.addiban.title');
  });

  it('returns correct title when type is bankCard', () => {
    expect(getModalTitle('bankCard')).toEqual(
      'web.balance.popup.addcard.title'
    );
  });

  it('returns correct title when type is phone', () => {
    expect(getModalTitle('phone')).toEqual('web.balance.popup.addphone.title');
  });

  it('returns correct title when type is undefined', () => {
    expect(getModalTitle(undefined)).toEqual('');
  });
});
