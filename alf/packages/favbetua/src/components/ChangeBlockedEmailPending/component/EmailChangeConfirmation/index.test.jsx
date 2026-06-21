import { render } from '@testing-library/react';
import { EmailChangeConfirmation } from './index';

jest.mock('@namespace/icons2', () => ({
  Image: (props) => <div {...props}>Mocked Image</div>
}));

describe('EmailChangeConfirmation', () => {
  it('should render correct layout', () => {
    const { container } = render(<EmailChangeConfirmation />);

    expect(container).toMatchSnapshot();
  });
});
