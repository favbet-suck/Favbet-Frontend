import { render } from '@testing-library/react';
import { Checkbox } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/Checkbox', () => {
  it('should render Checkbox with default params', () => {
    const { container } = render(<Checkbox />);
    const inputNode = container.querySelector('.input') as HTMLElement;
    if (inputNode) {
      inputNode.click();
    }
    expect(container).toMatchSnapshot();
  });

  it('should render Checkbox with additional params', () => {
    const { container } = render(
      <Checkbox label="test" checked={true} disabled={true} />
    );
    const inputNode = container.querySelector('.input') as HTMLElement;
    if (inputNode) {
      inputNode.blur();
    }
    expect(container).toMatchSnapshot();
  });
});
