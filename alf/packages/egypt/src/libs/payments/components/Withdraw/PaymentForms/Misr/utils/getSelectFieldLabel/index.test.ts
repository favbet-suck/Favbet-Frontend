import { getSelectFieldLabel } from './index';

describe('getSelectFieldLabel', () => {
  it('returns IBAN label when type is IBAN', () => {
    const result = getSelectFieldLabel('IBAN');

    expect(result).toEqual('web.balance.iban.title');
  });

  it('returns bank card label when type is bankCard', () => {
    const result = getSelectFieldLabel('bankCard');

    expect(result).toEqual('web.balance.card.title');
  });

  it('returns phone label when type is phone', () => {
    const result = getSelectFieldLabel('phone');

    expect(result).toEqual('web.balance.phonenumber.title');
  });

  it('returns empty string when type is undefined', () => {
    const result = getSelectFieldLabel(undefined);
    expect(result).toEqual('');
  });
});
