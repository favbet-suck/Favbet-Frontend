import { render } from '@testing-library/react';
import { Divider } from './index';

describe('Divider', () => {
  it('should render divider with correct text', () => {
    const { getByText } = render(<Divider />);

    const dividerLabel = getByText(
      'web.personaloffice.balance.paysense.separator'
    );

    expect(dividerLabel).toBeInTheDocument();
  });
});
