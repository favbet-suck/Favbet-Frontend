import { render } from '@testing-library/react';
import { CheckboxLabel } from './index';

describe('CheckboxLabel', () => {
  it('should render correct layout', () => {
    const { container } = render(<CheckboxLabel />);

    expect(container).toMatchSnapshot();
  });
});
