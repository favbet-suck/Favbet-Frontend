import { bsActiveBonus, normalizedBsActiveBonus } from '../../../mocks';
import { normalizeBonusSystemWager } from './index';

describe('bonuses/normalizers/normalizeBonusSystemWager', () => {
  it('should return new object with needed fields', () => {
    expect(normalizeBonusSystemWager(bsActiveBonus)).toStrictEqual(
      normalizedBsActiveBonus
    );
  });
});
