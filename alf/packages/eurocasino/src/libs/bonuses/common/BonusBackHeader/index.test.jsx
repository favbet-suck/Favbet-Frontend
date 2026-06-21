import { render } from '@testing-library/react';
import { BonusBackHeader } from './index';

jest.mock('@namespace/router', () => ({
  useHistory: () => ({ replace: jest.fn() })
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value),
    f: {
      getDateTime: jest.fn(() => ({
        minus: jest.fn(() => ({ toISODate: jest.fn() })),
        plus: jest.fn(() => ({ toISODate: jest.fn() }))
      }))
    }
  }),
  useLocation: jest.fn(() => ({ pathname: '' }))
}));

describe('libs/bonuses/common/BonusBackHeader', () => {
  const bonusId = '808';
  const bonusName = 'bonusName';

  test('title is displayed send in props', () => {
    const { getByText } = render(
      <BonusBackHeader
        title={`content.bonus.template.name.bs.${bonusId}`}
        bonusName={bonusName}
      />
    );
    const expected = getByText(`content.bonus.template.name.bs.${bonusId}`);

    expect(expected).toBeInTheDocument();
  });
});
