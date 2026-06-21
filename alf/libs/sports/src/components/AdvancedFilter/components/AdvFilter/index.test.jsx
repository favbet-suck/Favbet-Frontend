import { render } from '@testing-library/react';
import { AdvFilter } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn((ctx) => {
    const { AdvFilterInnerContext } = jest.requireActual('./store');

    if (ctx === AdvFilterInnerContext) {
      return jest.requireActual('react').useContext(ctx);
    }

    return [
      {},
      {
        SET_COMPONENT_EXPANDED: jest.fn(),
        UNSET_COMPONENT_EXPANDED: jest.fn()
      }
    ];
  })
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: false
  }))
}));

jest.mock('@namespace/common', () => ({
  useFixScroll: jest.fn(),
  lazyComponent: jest.fn()
}));

describe('AdvFilter', () => {
  it('should render AdvFilter', async () => {
    const { container } = render(<AdvFilter />);

    expect(container).toMatchSnapshot();
  });
});
