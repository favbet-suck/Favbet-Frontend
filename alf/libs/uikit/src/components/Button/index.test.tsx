import { render } from '@testing-library/react';
import { Icon } from '@namespace/icons2';
import { Button } from './index';

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => {
    return [
      {},
      {
        elementsConfig: {}
      }
    ];
  }),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/Button', () => {
  it('should render Button with default params', () => {
    const { container } = render(<Button />);
    expect(container).toMatchSnapshot();
  });

  it('should render Button with additional params', () => {
    const { container } = render(
      <Button
        disabled={true}
        fullWidth={true}
        iconOnly={true}
        processing={true}
        iconLeft={<Icon size="s" name="icons/nav_menu/" />}
      />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render Button with iconRight', () => {
    const { container } = render(
      <Button iconRight={<Icon size="s" name="icons/nav_menu/" />}>Test</Button>
    );
    expect(container).toMatchSnapshot();
  });
});
