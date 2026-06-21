import {
  bsFundsBonus,
  currency,
  normalizedBsFundsBonus,
  riskFreeBonus
} from '../../../mocks';
import { normalizeBsBonus } from '../normalizeBsBonus';
import { normalizeAllTypesBonuses } from '.';

jest.mock('../normalizeBsBonus', () => ({
  normalizeBsBonus: jest.fn()
}));

describe('bonuses/normalizers/normalizeBonusesList', () => {
  it('normalizeAllTypesBonuses should call normalizeBsBonus if there is bs_pwb bonus type and normalize bonuses', () => {
    (normalizeBsBonus as jest.Mock).mockReturnValue({
      ...normalizedBsFundsBonus,
      fullBonusType: 'bs_pwb'
    });
    const result = normalizeAllTypesBonuses({
      bonuses: [
        { type: 'bs_pwb', data: bsFundsBonus, currency },
        { type: 'crm_risk_free', data: riskFreeBonus, currency }
      ],
      currency
    });

    expect(normalizeBsBonus).toHaveBeenCalledWith(
      { ...bsFundsBonus, fullBonusType: 'bs_pwb' },
      currency
    );

    expect(result).toStrictEqual([
      { fullBonusType: 'bs_pwb', ...normalizedBsFundsBonus },
      { fullBonusType: 'crm_risk_free', ...riskFreeBonus }
    ]);
  });

  it('normalizeAllTypesBonuses should not call normalizeBsBonus if there is no bs_pwb bonus type', () => {
    const result = normalizeAllTypesBonuses({
      bonuses: [{ type: 'crm_risk_free', data: riskFreeBonus, currency }],
      currency
    });

    expect(normalizeBsBonus).not.toHaveBeenCalled();

    expect(result).toStrictEqual([
      { fullBonusType: 'crm_risk_free', ...riskFreeBonus }
    ]);
  });
});
