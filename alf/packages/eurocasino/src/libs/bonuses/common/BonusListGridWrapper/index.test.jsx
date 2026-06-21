import { render } from '@testing-library/react';
import { BonusListGridWrapper } from './index';

jest.mock('@alf/uikit', () => ({
  Box: jest.fn(({ children, ...props }) => (
    <div data-testid="bonus-list-grid-button" {...props}>
      {children}
    </div>
  ))
}));

describe('libs/bonuses/common/BonusListGridWrapper', () => {
  test('render `children`', () => {
    const { getByTestId } = render(
      <BonusListGridWrapper>
        <span data-testid="child">Child Content</span>
      </BonusListGridWrapper>
    );

    expect(getByTestId('child')).toBeInTheDocument();
  });

  test('Pass additional props to `Box`', () => {
    const { queryByTestId } = render(
      <BonusListGridWrapper data-test="bonus-grid" />
    );
    expect(queryByTestId('bonus-list-grid-button')).toHaveAttribute(
      'data-test',
      'bonus-grid'
    );
  });
});
