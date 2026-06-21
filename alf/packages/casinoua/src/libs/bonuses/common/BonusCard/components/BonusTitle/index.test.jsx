import { render } from '@testing-library/react';
import { BonusTitle } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key, props) => `${key}.${props}`)
  })
}));

jest.mock('@namespace/bonuses', () => ({
  bonusesActions: {},
  PREWAGER_BONUS_TYPE: 'prewager'
}));

describe('libs/bonuses/common/BonusCard/components/BonusTitle', () => {
  test('`t()` is called with the correct key when isBsBonus is true', () => {
    const { getByText } = render(
      <BonusTitle isBsBonus={true} id="789" name="bonusName" />
    );

    const expected = getByText('content.bonus.template.name.bs.789.bonusName');

    expect(expected).toBeInTheDocument();
  });

  test('`t()` is called with the correct key when a regular non bs bonus type is used', () => {
    const { getByText } = render(
      <BonusTitle isBsBonus={false} id="7891" name="bonusName1" />
    );

    const expected = getByText('content.bonus.template.name.7891.bonusName1');

    expect(expected).toBeInTheDocument();
  });
});
