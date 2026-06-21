import { render } from '@testing-library/react';
import { TaxComponentTitle } from './index';

describe('TaxComponentTitle', () => {
  it('should render correct layout', () => {
    const { container } = render(<TaxComponentTitle />);

    expect(container).toMatchSnapshot();
  });
});
