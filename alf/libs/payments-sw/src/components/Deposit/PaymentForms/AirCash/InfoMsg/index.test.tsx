import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { InfoMsg } from './index';

jest.mock('@namespace/themes', () => ({
  useGetThemeIcons: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@alf/uikit', () => ({
  AText: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  Box: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

describe('@payments-sw/src/components/InfoMsg', () => {
  it('should renders InfoMsg', () => {
    const { container } = render(<InfoMsg />);
    expect(container).toMatchSnapshot();
  });
});
