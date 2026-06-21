import { FC } from 'react';
import { render } from '@testing-library/react';
import { Input } from '../Input';
import { ControlProps, Field } from './index';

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
  useCallback: jest.fn((val: unknown) => val)
}));

describe('@alf-uikit/src/components/Field', () => {
  it('should render Field with default params', () => {
    const { container } = render(<Field />);
    expect(container).toMatchSnapshot();
  });

  it('should render Field with additional params', () => {
    const { container } = render(
      <Field
        label="Label"
        labelPosition="top"
        helpText="test"
        control={Input as FC<ControlProps>}
      />
    );
    expect(container).toMatchSnapshot();
  });
});
