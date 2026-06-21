import { PAYMENT_CARD } from '../constants';
import { getCardType, getExpMonthYear, withdrawAllowed } from './index';

describe('pankeeper/utils', () => {
  it('getCardType should return Mastercard', () => {
    const mastercardCardNumber = '5356879159661806';
    expect(getCardType(mastercardCardNumber)).toBe(PAYMENT_CARD.MASTERCARD);
  });

  it('getCardType should return Visa', () => {
    const visaCardNumber = '4607486644684292';
    expect(getCardType(visaCardNumber)).toBe(PAYMENT_CARD.VISA);
  });

  it('getCardType should return Other', () => {
    const otherCardNumber = '2200770212724456';
    expect(getCardType(otherCardNumber)).toBe(PAYMENT_CARD.OTHER);
  });

  it('withdrawAllowed: should check allowance of withdraw', () => {
    const cardStatus = 2;
    expect(withdrawAllowed(cardStatus)).toBeTruthy();
  });

  it('getExpMonthYear: should return month and year separately', () => {
    const expDate = '02/27';
    const expectedResult = {
      expMonth: '02',
      expYear: '2027'
    };
    expect(getExpMonthYear(expDate)).toEqual(expectedResult);
  });
});
