import { render } from '@testing-library/react';
import { ModalDialog } from './index';

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => {
    return [
      {},
      {
        elementsConfig: {}
      }
    ];
  }),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/ModalDialog', () => {
  it('should render ModalDialog with default params', () => {
    const { container } = render(<ModalDialog />);
    expect(container).toMatchSnapshot();
  });
});
