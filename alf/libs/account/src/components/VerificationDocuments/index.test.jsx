import { render } from '@testing-library/react';
import VerificationDocuments from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  LocalizedLink: () => ''
}));

jest.mock('@namespace/themes', () => ({
  COLOR_SCHEME: jest.fn().mockReturnValue({
    SECONDARY: 'secondary',
    PRIMARY: 'primary'
  }),
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'AlertNotification'
  },
  useGetThemeIcons: jest.fn(),
  getThemesComponent: jest.fn(),
  // eslint-disable-next-line no-unused-vars
  getPartnerComponent: jest.fn((Component, _componentName) => Component)
}));

jest.mock('@namespace/cms', () => ({
  useConfig: jest.fn(() => ({ config: '' })),
  SiteSettingsContext: 'SiteSettingsContext',
  useGeneralRoutes: () => ({ helperText: '' }),
  useOtherSettings: () => ({ isHideNeedHelpLabel: true })
}));

jest.mock('@namespace/common', () => ({
  Stepper: () => '',
  lazyComponent: () => {},
  useStepperCtxStore: jest.fn(() => ({
    activeStep: 1,
    success: false,
    error: false,
    errorCode: '',
    formData: {},
    errorFields: []
  }))
}));

jest.mock('@namespace/user', () => ({}));

jest.mock('@namespace/chats', () => ({
  ChatsContext: 'ChatsContext',
  SENDER_CHAT: '',
  useOpenChat: () => ({ openChat: () => {} }),
  useSupport: jest.fn(() => ({ chatName: '' }))
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockImplementation((context) => {
    switch (context) {
      case 'UserContext':
        return [{ documents: [], accountStatuses: {} }];
      case 'SiteSettingsContext':
        return [{ siteConfig: { supportChatName: '' } }];
      case 'ChatsContext':
        return [{}, { SHOW_CHAT() {}, HIDE_CHAT() {} }];
      default:
        return undefined;
    }
  })
}));

jest.mock('@namespace/auth', () => ({
  Support: () => <div data-testId="support" />
}));

describe('@account/src/components/VerificationDocuments', () => {
  it('should render VerificationDocuments with "isShowNeedHelpLink"', () => {
    const { getByTestId } = render(
      <VerificationDocuments isShowNeedHelpLink={true} />
    );
    const targetNode = getByTestId('support');

    expect(targetNode).toBeInTheDocument();
  });

  it('should render VerificationDocuments without "isShowNeedHelpLink"', () => {
    const { container } = render(<VerificationDocuments />);
    expect(container).toMatchSnapshot();
  });
});
