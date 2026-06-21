import { render } from '@testing-library/react';
import { StatusIcon } from './index';

jest.mock('@namespace/icons2', () => ({
  Icon: () => <div data-testid="icon" />
}));

describe('libs/bets/src/common/StatusIcon', () => {
  it('should return null', () => {
    const { container } = render(<StatusIcon cardItemResult="random-result" />);
    expect(container).toBeEmptyDOMElement();
  });

  it('should return Icon', () => {
    const { getByTestId } = render(<StatusIcon cardItemResult="win" />);
    const result = getByTestId('icon');

    expect(result).toBeInTheDocument();
  });
});
