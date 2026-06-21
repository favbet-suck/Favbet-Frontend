import { crmFundsBonus, freeSpinBonus, riskFreeBonus } from '../../../mocks';
import { normalizeBonusesList } from './index';

describe('bonuses/normalizers/normalizeBonusesList', () => {
  it('normalizeBonusesList should make object with data from bonuses list', () => {
    expect(
      normalizeBonusesList([riskFreeBonus, crmFundsBonus, freeSpinBonus])
    ).toStrictEqual({
      data: {
        6704290: riskFreeBonus,
        8778755: crmFundsBonus,
        10476238: freeSpinBonus
      },
      ids: [6704290, 8778755, 10476238]
    });
  });
});
