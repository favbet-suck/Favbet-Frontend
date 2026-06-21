import React from 'react';
import { render } from '@testing-library/react';
import { InputCopy } from './index';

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
  useCallback: jest.fn((fn) => fn),
  onChange: jest.fn(),
  onClean: jest.fn()
}));

describe('@alf-uikit/src/components/InputCopy', () => {
  const onChange = jest.fn();
  const onClean = jest.fn();

  it('should render InputCopy with default params', () => {
    const { container } = render(
      <InputCopy tooltipText="test" onChange={onChange} onClean={onClean} />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render InputCopy with additional params', () => {
    const { container } = render(
      <InputCopy onChange={onChange} onClean={onClean} />
    );
    const inputNode = container.querySelector('.iconContainer') as HTMLElement;
    inputNode?.click();
    expect(container).toMatchSnapshot();
  });
});
