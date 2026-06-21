import { fireEvent, render } from '@testing-library/react';
import { BonusListShowMoreButton } from './index';

jest.mock('@alf/uikit', () => ({
  Box: jest.fn(({ children, ...props }) => (
    <div data-testid="bonus-list-show-button" {...props}>
      {children}
    </div>
  )),
  Button: jest.fn(({ children, ...props }) => (
    <button {...props}>{children}</button>
  ))
}));

describe('libs/bonuses/common/BonusListShowMoreButton', () => {
  const defaultProps = {
    title: 'Show More',
    onClick: jest.fn(),
    isFetching: false
  };

  test('render `children`', () => {
    const { getByText } = render(<BonusListShowMoreButton title="chinazes" />);

    expect(getByText('chinazes')).toBeInTheDocument();
  });

  test('Calls `onClick()` when clicked', () => {
    const { queryByTestId } = render(
      <BonusListShowMoreButton {...defaultProps} />
    );
    fireEvent.click(queryByTestId('bonus-list-show-button'));
    expect(defaultProps.onClick).toHaveBeenCalledTimes(1);
  });

  test('Passes `isFetching` to `processing`', () => {
    const { queryByTestId } = render(
      <BonusListShowMoreButton isFetching="isFetching" />
    );
    expect(queryByTestId('bonus-list-show-button')).toHaveAttribute(
      'processing',
      'isFetching'
    );
  });
});
