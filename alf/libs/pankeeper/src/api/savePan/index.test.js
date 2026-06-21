import { post } from '@namespace/helpers';
import { savePan } from './index';

jest.mock('@namespace/helpers', () => ({
  post: jest.fn().mockImplementation(() => Promise.resolve({}))
}));

describe('pankeeper/api/savePan', () => {
  it('savePan', async () => {
    const url = '/pankeeper/frontend_api/save_pan/';
    const userId = 1368059;
    const ssid = 'ssid';
    const expMonth = '03';
    const expYear = '2027';
    const cardNumber = '4411114441720046';
    const accountingId = 'accountingId';
    const cardHolder = 'Ivan Alexandru';
    const isDeposit = true;
    const isNewCard = true;
    const cardDescription = '';
    const requestParams = {
      user_id: String(userId),
      accounting_id: accountingId,
      ssid,
      card_number: cardNumber.replace(/[\s]/g, ''),
      exp_month: String(expMonth),
      exp_year: String(expYear),
      deposit: isDeposit,
      card_holder_name: cardHolder,
      save_to_db: isNewCard,
      description: cardDescription
    };
    await savePan({
      userId,
      accountingId,
      ssid,
      cardNumber,
      expMonth,
      expYear,
      cardHolder,
      cardDescription
    });
    expect(post).toHaveBeenCalledWith(url, requestParams);
  });
});
