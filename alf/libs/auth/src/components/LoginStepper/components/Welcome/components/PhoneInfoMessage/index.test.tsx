import { render } from '@testing-library/react';
import { PhoneInfoMessage } from './index';

describe('PhoneInfoMessage', () => {
  it('should render correct layout', () => {
    const { container } = render(<PhoneInfoMessage />);

    expect(container).toMatchSnapshot();
  });
});
