import { render } from '@testing-library/react';
import { useAdvFilterStore } from '../../../storeAdvFilter';
import { FilterIcon } from '.';

describe('FilterIcon', () => {
  it('should render FilterIcon', () => {
    const { container } = render(<FilterIcon />);

    expect(container).toMatchSnapshot();
  });

  it('should render red dot if saved filter exists', async () => {
    useAdvFilterStore.setState({ advFilter: [1, 2, 3] });
    const { container } = render(<FilterIcon />);

    expect(container).toMatchSnapshot();
  });

  it('should not render red dot if saved filter is empty', async () => {
    useAdvFilterStore.setState({ advFilter: [] });
    const { container } = render(<FilterIcon />);

    expect(container).toMatchSnapshot();
  });
});
