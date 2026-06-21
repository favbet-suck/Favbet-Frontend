import { render } from '@testing-library/react';
import { Box } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val),
  cloneElement: jest.fn(() => <div>test</div>)
}));

describe('@alf-uikit/src/components/Box', () => {
  it('should render Box with default params', () => {
    const { container } = render(<Box />);
    expect(container).toMatchSnapshot();
  });

  it('should render Box with additional params', () => {
    const { container } = render(
      <Box
        flexGrow="test"
        flexBasis="test"
        flexShrink={0}
        padding="test"
        margin="test"
        inject={true}
        wrap={true}
      />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render Box with danger', () => {
    const { container } = render(
      <Box danger={true} padding="s 20" margin="20 20" />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render Box with single padding and margin', () => {
    const { container } = render(<Box danger={true} padding="s" margin="xs" />);
    expect(container).toMatchSnapshot();
  });

  it('should render Box with multiple paddings and margins', () => {
    const { container } = render(
      <Box danger={true} padding="s m" margin="xs xl" />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render Box with incorrect paddings and margins', () => {
    const { container } = render(
      <Box danger={true} padding="s 10" margin="20" />
    );
    expect(container).toMatchSnapshot();
  });
});
