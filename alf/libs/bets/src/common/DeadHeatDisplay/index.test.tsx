import { render } from '@testing-library/react';
import { DeadHeatDisplay } from './index';

jest.mock('@alf/uikit', () => ({
  AText: () => <div data-testid="a-text" />
}));

describe('libs/bets/DeadHeatDisplay', () => {
  it('should return null', () => {
    const { container } = render(<DeadHeatDisplay effectiveCoef={0} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('should return AText', () => {
    const { getByTestId } = render(<DeadHeatDisplay effectiveCoef={2} />);
    const result = getByTestId('a-text');

    expect(result).toBeInTheDocument();
  });
});
