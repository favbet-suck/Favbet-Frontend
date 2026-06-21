import { render } from '@testing-library/react';
import { EventGroupLabel } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/EventGroupLabel', () => {
  it('should render EventGroupLabel with default params', () => {
    const { container } = render(<EventGroupLabel />);
    expect(container).toMatchSnapshot();
  });

  it('should render EventGroupLabel with event eventGroup', () => {
    const { container } = render(<EventGroupLabel eventGroup="2" />);
    expect(container).toMatchSnapshot();
  });

  it('should render EventGroupLabel with event eventGroup equal 3', () => {
    const { container } = render(<EventGroupLabel eventGroup="3" />);
    expect(container).toMatchSnapshot();
  });
});
