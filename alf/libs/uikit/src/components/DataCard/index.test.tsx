import { render } from '@testing-library/react';
import { DataCard } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/DataCard', () => {
  it('should render DataCard with default params', () => {
    const { container } = render(<DataCard />);
    expect(container).toMatchSnapshot();
  });

  it('should render DataCard with additional params', () => {
    const { container } = render(
      <DataCard header="test" content="test" footer="test" />
    );
    expect(container).toMatchSnapshot();
  });
});
