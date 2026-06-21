import { render } from '@testing-library/react';
import { type UserMenuProps } from '@namespace/layout';
import { UserMenu } from './index';

const mockUserMenuCore = jest.fn<
  React.ReactElement,
  [UserMenuProps & { children?: React.ReactNode }]
>(({ children }) => <div>{children}</div>);

jest.mock('@namespace/layout', () => ({
  UserMenu: (props: UserMenuProps) => mockUserMenuCore(props)
}));

describe('UserMenu', () => {
  it('should render UserMenuCore with showDropdownIcon set to false', () => {
    render(<UserMenu isOpen={false} />);

    expect(mockUserMenuCore).toHaveBeenCalledWith(
      expect.objectContaining({
        showDropdownIcon: false
      })
    );
  });

  it('should pass through all props to UserMenuCore', () => {
    const props: UserMenuProps = {
      isOpen: true,
      showBalance: true,
      showDepositButton: true
    };

    render(<UserMenu {...props} />);

    expect(mockUserMenuCore).toHaveBeenCalledWith(
      expect.objectContaining({
        ...props,
        showDropdownIcon: false
      })
    );
  });

  it('should override showDropdownIcon to false even if passed as true', () => {
    render(<UserMenu isOpen={false} showDropdownIcon={true} />);

    expect(mockUserMenuCore).toHaveBeenCalledWith(
      expect.objectContaining({
        showDropdownIcon: false
      })
    );
  });
});
