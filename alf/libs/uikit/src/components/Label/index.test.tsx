import { render } from '@testing-library/react';
import { Label } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/Label', () => {
  it('should render Label with default params', () => {
    const { container } = render(<Label>Label</Label>);
    expect(container).toMatchSnapshot();
  });
});
