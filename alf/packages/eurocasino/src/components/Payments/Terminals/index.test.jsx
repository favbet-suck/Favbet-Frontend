import { useContext } from 'react';
import { render } from '@testing-library/react';
import { TerminalsForm } from './index';

jest.mock('@namespace/themes', () => ({
  useColorScheme: jest.fn().mockReturnValue({
    isDarkModeEnabled: true
  }),
  getThemesComponent: (Component) => Component
}));

jest.mock('@namespace/account', () => ({
  useVerifyDocuments: jest.fn().mockReturnValue({})
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }) => <div {...props}>{children}</div>,
  AText: (props) => global.mockComponent('AText')(props)
}));

jest.mock('@namespace/payments-sw', () => ({
  PaymentFormWrapper: ({ children, ...props }) => (
    <div {...props}>{children}</div>
  ),
  useGetPaymentService: jest.fn().mockReturnValue({}),
  PAYMENT_TYPES: {
    DEPOSIT: 'deposit'
  }
}));

jest.mock('./UnverifiedUserScreen', () => ({
  UnverifiedUserScreen: () => <div />
}));

jest.mock('@namespace/icons2', () => ({
  Icon: () => <div />,
  Image: () => <div />
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: true
  }))
}));

jest.mock('@namespace/user', () => ({
  UserContext: 'UserContext',
  useVerifyDocuments: jest.fn().mockReturnValue({})
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

describe('@payments-sw/src/components/Deposit/PaymentForms/Terminals', () => {
  beforeEach(() => {
    useContext.mockImplementation((context) => {
      if (context === 'UserContext') {
        return [{ id: 100 }];
      }
      return [];
    });
  });

  it('TerminalsForm renders', () => {
    const { container } = render(<TerminalsForm />);
    expect(container).toMatchSnapshot();
  });
});
