import { render } from '@testing-library/react';
import { Text } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val),
  cloneElement: jest.fn(() => <div>test</div>)
}));

describe('@alf-uikit/src/components/Text', () => {
  it('should render Text with default params', () => {
    const { container } = render(<Text color="--test" />);
    expect(container).toMatchSnapshot();
  });

  it('should render Text with additional params', () => {
    const { container } = render(
      <Text
        breakWord="break-word"
        semibold={true}
        decoration="underline"
        overflow="ellipsis"
      />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render Text with intent', () => {
    const { container } = render(<Text intent="color_1" />);
    expect(container).toMatchSnapshot();
  });

  it('should render Text with inject', () => {
    const { container } = render(<Text inject={true}>Injected Content</Text>);
    expect(container).toMatchSnapshot();
  });

  it('should render Text with danger', () => {
    const { container } = render(<Text danger={true}>Dangerous Content</Text>);
    expect(container).toMatchSnapshot();
  });
});
