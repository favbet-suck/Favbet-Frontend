import { render } from '@testing-library/react';
import { BonusesListHeader } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => `${key}`)
  })
}));

describe('libs/bonuses/common/BonusesListHeader', () => {
  test('title is displayed correctly', () => {
    const { getByText } = render(<BonusesListHeader title="chinazes" />);

    const expected = getByText('header.chinazes');

    expect(expected).toBeInTheDocument();
  });
});
