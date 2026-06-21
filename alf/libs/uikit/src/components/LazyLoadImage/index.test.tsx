import { render } from '@testing-library/react';
import { LazyLoadImage } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/LazyLoadImage', () => {
  it('should render LazyLoadImage with default params', () => {
    const { container } = render(<LazyLoadImage src="" alt="" />);
    expect(container).toMatchSnapshot();
  });
});
