import { useContext } from 'react';
import { render } from '@testing-library/react';
import { Tax } from './index';

jest.mock('./UATax', () => ({
  UATax: (props: { [key: string]: unknown }) => (
    <div data-testId="extendedTax" {...props} />
  )
}));

jest.mock('./TaxWithCurrency', () => ({
  TaxWithCurrency: (props: { [key: string]: unknown }) => (
    <div data-testId="taxWithCurrency" {...props} />
  )
}));

jest.mock('./OUGTax', () => ({
  OUGTax: (props: { [key: string]: unknown }) => (
    <div data-testId="ougTax" {...props} />
  )
}));

jest.mock('./Wrapper', () => ({
  Wrapper: (props: { [key: string]: unknown }) => (
    <div data-testId="wrapper" {...props} />
  )
}));

jest.mock('@namespace/cms', () => ({
  PageContext: 'PageContext'
}));

jest.mock('@namespace/icons2', () => ({
  Icon: (props: { [key: string]: unknown }) =>
    global.mockComponent('Icon')(props)
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

describe('payments-sw/src/common/Tax', () => {
  beforeEach(() => {
    (useContext as jest.Mock).mockImplementation((context) => {
      if (context === 'PageContext') {
        return {
          page: {
            pageConfig: {
              taxComponent: ''
            }
          }
        };
      }
      return [];
    });
  });

  it('should render Tax component', () => {
    const { container } = render(<Tax />);
    expect(container).toMatchSnapshot();
  });

  it('should render ExtendedTax comp', () => {
    (useContext as jest.Mock).mockImplementation((context) => {
      if (context === 'PageContext') {
        return {
          page: {
            pageConfig: {
              taxComponent: 'UATax'
            }
          }
        };
      }
      return [];
    });
    const { getByTestId } = render(<Tax />);
    const targetNode = getByTestId('extendedTax');
    expect(targetNode).toBeInTheDocument();
  });

  it('should render TaxWithCurrency comp', () => {
    (useContext as jest.Mock).mockImplementation((context) => {
      if (context === 'PageContext') {
        return {
          page: {
            pageConfig: {
              taxComponent: 'CurrencyTax'
            }
          }
        };
      }
      return [];
    });
    const { getByTestId } = render(<Tax />);
    const targetNode = getByTestId('taxWithCurrency');
    expect(targetNode).toBeInTheDocument();
  });

  it('should render OUGTax comp', () => {
    (useContext as jest.Mock).mockImplementation((context) => {
      if (context === 'PageContext') {
        return {
          page: {
            pageConfig: {
              taxComponent: 'OUGTax'
            }
          }
        };
      }
      return [];
    });
    const { getByTestId } = render(<Tax />);
    const targetNode = getByTestId('ougTax');
    expect(targetNode).toBeInTheDocument();
  });
});
