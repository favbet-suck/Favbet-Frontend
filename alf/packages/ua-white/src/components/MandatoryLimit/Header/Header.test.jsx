import { render } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import Header from './Header';

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/icons2', () => ({
  Image: ({ children, ...props }) => (
    <div data-testid="image" {...props}>
      {children}
    </div>
  )
}));

jest.mock('react', () => ({
  ...jest.requireActual('react')
}));

describe('Header', () => {
  it('should render correct layout', () => {
    useDeviceStore.mockReturnValue({
      isDesktop: true
    });

    const { container } = render(<Header />);

    expect(container).toMatchSnapshot();
  });
});
