import { render } from '@testing-library/react';
import { FiltersSlider } from './index';

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/FiltersSlider', () => {
  it('should render FiltersSlider with default params', () => {
    const { container } = render(<FiltersSlider items={[]} />);
    expect(container).toMatchSnapshot();
  });

  it('should render FiltersSlider with items', () => {
    const { container } = render(
      <FiltersSlider
        items={[
          {
            label: 'All games',
            isActive: true,
            id: '1'
          }
        ]}
      />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render FiltersSlider with addtional params', () => {
    const { container } = render(
      <FiltersSlider
        items={[
          {
            label: 'All games',
            isActive: true,
            id: '1'
          },
          { label: 'All games', id: 'test', isActive: false, logo: 'test' }
        ]}
        classNames={{
          itemClassName: 'test',
          textClassName: 'test',
          buttonClassName: 'test',
          activeTextClassName: 'test'
        }}
      />
    );
    expect(container).toMatchSnapshot();
  });
});
