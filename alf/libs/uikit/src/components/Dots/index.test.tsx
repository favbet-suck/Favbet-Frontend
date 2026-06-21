import { render } from '@testing-library/react';
import { Dots } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('uikit/Dots', () => {
  it('should render Dots with default params', () => {
    const { container } = render(
      <Dots dotsNumber={5} activeIndex={0} setActiveIndex={() => {}} />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render Dots with additional params', () => {
    const { container } = render(
      <Dots
        dotsNumber={5}
        activeIndex={2}
        setActiveIndex={() => {}}
        config={{
          position: 'inside',
          background: true,
          type: 'small'
        }}
      />
    );

    const inputNode = container.querySelector('.small_wrapper');
    if (inputNode instanceof HTMLElement) {
      inputNode.click();
    }

    expect(container).toMatchSnapshot();
  });
});
