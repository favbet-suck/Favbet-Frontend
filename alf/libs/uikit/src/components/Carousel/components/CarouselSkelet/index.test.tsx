import { render } from '@testing-library/react';
import { CarouselSkelet } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val: unknown) => val)
}));

describe('@alf-uikit/src/components/Carousel/components/CarouselSkelet', () => {
  it('should render CarouselSkelet with default params', () => {
    const { container } = render(<CarouselSkelet />);
    expect(container).toMatchSnapshot();
  });
});
