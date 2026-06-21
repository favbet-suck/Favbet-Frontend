import { render } from '@testing-library/react';
import ProgressTitle from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children }) => <div>{children}</div>,
  Box: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key, props) => `${key}.${props}`)
  })
}));

describe('libs/bonuses/common/RemainFreeSpinsProgressBar/components/ProgressTitle', () => {
  test('should display the translation correctly', () => {
    const bonus = {
      remainCount: 'remainCount',
      freespinCount: 'freespinCount'
    };
    const { getByText } = render(<ProgressTitle bonus={bonus} />);

    const expected = getByText(
      'account.bonusCard.freespins.countValue.remainCount,freespinCount'
    );

    expect(expected).toBeInTheDocument();
  });
});
