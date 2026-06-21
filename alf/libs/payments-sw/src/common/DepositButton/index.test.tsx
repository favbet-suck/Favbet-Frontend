import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { DepositButton } from './index';

const mockShowNotification = jest.fn();

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/user', () => ({
  useDefineDepositPath: jest.fn(() => ''),
  useLudomanInVerification: jest.fn(() => ({
    showNotification: mockShowNotification
  })),
  isRepeatedVerificationRequired: jest.fn(() => false)
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(() => ({})),
  useConfig: jest.fn().mockReturnValue({ config: {} }),
  useGeneralRoutes: jest.fn(() => ({ preMatchLobby: '' }))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((v) => v) }),
  useLocation: jest.fn(() => ({ pathname: '' })),
  LocalizedLink: ({ children }: { children: ReactNode }) => children
}));

jest.mock('@namespace/analytics', () => ({
  useLogAmplitude: jest.fn().mockReturnValue(jest.fn()),
  logAction: jest.fn(),
  LOG_ACTIONS: {}
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([
    {
      userOptions: {
        uploadAdditionalInfoDocTypes: []
      }
    },
    {}
  ])
}));

describe('DepositButton', () => {
  it('expect showNotification function been called on deposit-button click', () => {
    const { container } = render(<DepositButton id="10" />);

    (container.querySelector('.buttonWrapper') as HTMLElement).click();

    expect(mockShowNotification).toHaveBeenCalledWith();
  });
});
