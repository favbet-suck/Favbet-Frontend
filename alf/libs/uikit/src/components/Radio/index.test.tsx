import { render } from '@testing-library/react';
import { Radio } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  LocalizedLink: jest.fn(() => <div />)
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/Radio', () => {
  it('should render Radio with default params', () => {
    const { container } = render(<Radio />);
    expect(container).toMatchSnapshot();
  });

  it('should render Radio with additional params', () => {
    const { container } = render(<Radio disabled={true} label="test" />);
    expect(container).toMatchSnapshot();
  });
});
