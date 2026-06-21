import { render } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { BonusHunterBlock } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }) => <div>{children}</div>,
  Button: ({ children, ...props }) => <div {...props}>{children}</div>,
  AText: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key)
  })
}));

jest.mock('@namespace/icons2', () => ({
  Image: ({ children, ...props }) => (
    <div data-testid="image" {...props}>
      {children}
    </div>
  ),
  Icon: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('@namespace/user', () => ({
  UserContext: 'UserContext'
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

describe('libs/bonuses/components/BonusHunterWrapper/BonusHunterBlock', () => {
  it('Renders all elements correctly', () => {
    useDeviceStore.mockReturnValue({
      isMobile: false
    });

    const { getByText, queryByTestId } = render(<BonusHunterBlock />);

    expect(queryByTestId('image')).toHaveAttribute(
      'data-role',
      'bonuses-v2-bonus-hunter-image'
    );

    expect(getByText('web.bonuses.blocked.1')).toBeInTheDocument();
  });
});
