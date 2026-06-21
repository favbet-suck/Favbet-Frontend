import {
  bsFundsBonus,
  cmsBonusTemplate,
  currency,
  formattedCurrency,
  normalizedBsFundsBonus
} from '../../../mocks';
import { normalizeBsBonus } from './index';

describe('bonuses/normalizers/normalizeBsBonus', () => {
  it(`normalizeBsBonus returns normalized bs bonus 
   to correct display as funds bonus like crm funds bonus`, () => {
    expect(
      normalizeBsBonus(
        bsFundsBonus,
        currency,
        cmsBonusTemplate,
        formattedCurrency
      )
    ).toStrictEqual(normalizedBsFundsBonus);
  });
});
