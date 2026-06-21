import { ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import { PhoneSearch } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useEffect: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val),
  useContext: jest.fn(() => {
    return [
      {},
      {
        elementsConfig: {}
      }
    ];
  }),
  useMemo: jest.fn((val) => val)
}));

jest.mock('@namespace/themes', () => ({
  useGetThemeConfig: jest.fn(),
  ELEMENT_NAMES: {
    Input: 'Input'
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getPartnerComponent: jest.fn((Component, _componentName) => Component)
}));

jest.mock('../Input', () => ({
  Input: () => null
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({ children, ...props }: { children: ReactNode }) => (
    <div data-testid="icon-test" {...props}>
      {children}
    </div>
  ),
  Flag: ({ children, ...props }: { children: ReactNode }) => (
    <div data-testid="flag-test" {...props}>
      {children}
    </div>
  )
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: true
  }))
}));

describe('@uikit/components/PhoneSearch', () => {
  it('should render PhoneSearch with empty "isoCode"', () => {
    render(<PhoneSearch value={{ isoCode: '', number: '' }} />);

    const result = screen.queryByTestId('flag');

    expect(result).not.toBeInTheDocument();
  });

  it('should render PhoneSearch with non-empty "isoCode"', () => {
    render(<PhoneSearch value={{ isoCode: 'UA', number: '' }} />);

    const result = screen.queryByTestId('flag');

    expect(result).toBeInTheDocument();
  });
});
