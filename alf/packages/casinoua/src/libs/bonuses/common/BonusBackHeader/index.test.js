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
  const title = 'chinazes';

  test('title is displayed send in props', () => {
    const { getByText } = render(<BonusBackHeader title={title} />);
    const expected = getByText(title);

    expect(expected).toBeInTheDocument();
  });

  test('title displayed default text', () => {
    const { getByText } = render(<BonusBackHeader />);
    const expected = getByText(
      'personalOffice.bonuses.bonusDetails.bonusDetail'
    );

    expect(expected).toBeInTheDocument();
  });
});
