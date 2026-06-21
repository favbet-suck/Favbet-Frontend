import { render } from '@testing-library/react';
import { Link } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/Link', () => {
  it('should render Link with default params', () => {
    const { container } = render(<Link to="test" Component="a" />);
    expect(container).toMatchSnapshot();
  });
});
