import { render } from '@testing-library/react';
import { Chips } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react')
}));

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  useAdvFilterInnerCtxStore: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: true
  }))
}));

describe('Chips', () => {
  it('should render Chips component', () => {
    const { container } = render(<Chips />);

    expect(container).toMatchSnapshot();
  });
});
