import { render } from '@testing-library/react';
import OUGTaxInfo from './OUGTaxInfo';

describe('OUGTaxInfo', () => {
  it('should render correct layout', () => {
    const { container } = render(<OUGTaxInfo />);

    expect(container).toMatchSnapshot();
  });
});
