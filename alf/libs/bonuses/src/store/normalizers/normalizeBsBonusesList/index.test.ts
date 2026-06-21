import { bsFundsBonus, currency, normalizedBsFundsBonus } from '../../../mocks';
import { normalizeBsBonus } from '../normalizeBsBonus';
import { normalizeBsBonusesList } from './index';

jest.mock('../normalizeBsBonus', () => ({
  normalizeBsBonus: jest.fn().mockReturnValue(normalizedBsFundsBonus)
}));

describe('bonuses/normalizers/normalizeBsBonusesList', () => {
  it(`normalizeBsBonusesList should filter bonuses if they
    have status CANCELED_BY_MANAGER or different currency from user`, () => {
    const bonusWithWrongCurrency = {
      ...bsFundsBonus,
      currency: {
        currency: 'EUR',
        casinoMinBetAmount: 5,
        casinoMaxBetAmount: 200,
        sportsbookMinBetAmount: 5,
        sportsbookMaxBetAmount: 5
      }
    };
    const bonusWithWrongStatus = {
      ...bsFundsBonus,
      status: 'cancelled_by_manager' as const
    };

    const filteredBonuses = normalizeBsBonusesList(
      [bonusWithWrongStatus, bsFundsBonus, bonusWithWrongCurrency],
      currency
    );

    expect(normalizeBsBonus).toHaveBeenCalledWith(bsFundsBonus, currency);
    expect(filteredBonuses).toStrictEqual([normalizedBsFundsBonus]);
  });
});
