import { Card } from '../api/bankCard/types';
import { getKeyByServiceId } from './getKeyByServiceId';
import {
  createApplePaySessionRequestPayload,
  formatErrorMessage,
  formatLastDepositAmount,
  formatSuccessMessage,
  getExtPaySysErrorMsg,
  isWallet
} from './index';

jest.mock('../constants', () => ({
  PAYMENT_SERVICE_IDS: {
    AIR_CASH: 10096
  },
  CARD_HASH_SERVICE_KEYS: ['BANK_CARD', 'EPAY_BANK_CARD'],
  PAN_TYPE: {
    PAN: 'pan',
    PAN_TOKEN: 'pan_token',
    WALLET: 'wallet'
  }
}));

describe('payments-sw/utils', () => {
  it('formatErrorMessage should return translation label for error code', () => {
    const errorCode = '500';
    const errorAsObj = { code: errorCode };
    const errorAsStr = errorCode;
    expect(formatErrorMessage(errorAsObj)).toBe(
      `accountingMessages.${errorCode}`
    );
    expect(formatErrorMessage(errorAsStr)).toBe(
      `accountingMessages.${errorCode}`
    );
  });

  it('formatSuccessMessage should return message string', () => {
    const msg = 'successMsg';
    expect(formatSuccessMessage({}, msg)).toBe(msg);
  });

  it('formatSuccessMessage should call callback argument', () => {
    const msg = jest.fn();
    const data = 'testData';
    formatSuccessMessage(data, msg);
    expect(msg).toHaveBeenCalledWith(data);
  });

  it('getKeyByServiceId should return ps key', () => {
    const expectedKey = 'AIR_CASH';
    const airCashSid = 10096;

    expect(getKeyByServiceId(airCashSid)).toBe(expectedKey);
  });

  it('isWallet should return true in case of the card has characteristics of a wallet', () => {
    const card = { type: 'wallet' } as Card;
    expect(isWallet(card)).toBeTruthy();
  });
  it('getExtPaySysErrorMsg should return correct translation key', () => {
    const errorCode = 'errorCode';
    const expected = `web.error.${errorCode}`;
    expect(getExtPaySysErrorMsg(errorCode)).toBe(expected);
  });
  it('getExtPaySysErrorMsg should return correct translation key', () => {
    const countryCode = 'UA';
    const currencyCode = 'UAH';
    const amount = '100';
    const expected = {
      countryCode,
      currencyCode,
      supportedNetworks: ['visa', 'masterCard', 'amex', 'discover'],
      merchantCapabilities: ['supports3DS'],
      total: {
        label: 'Apple Pay',
        type: 'final',
        amount: '100.00'
      }
    };
    expect(
      createApplePaySessionRequestPayload(
        countryCode,
        currencyCode,
        amount,
        'Apple Pay'
      )
    ).toEqual(expected);
  });
  it('formatLastDepositAmount should return formatted amount', () => {
    const amount = '100.00';
    const expected = '100';
    expect(formatLastDepositAmount(amount)).toBe(expected);
  });
  it('formatLastDepositAmount should return formatted amount', () => {
    const amount = '100.02';
    const expected = '100.02';
    expect(formatLastDepositAmount(amount)).toBe(expected);
  });
});
