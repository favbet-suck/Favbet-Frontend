import React from 'react';
import { render } from '@testing-library/react';
import { Iframe } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val: unknown) => val)
}));

describe('@alf-uikit/src/components/Iframe', () => {
  it('should render Iframe with default params', () => {
    const { container } = render(<Iframe />);
    expect(container).toMatchSnapshot();
  });
});
