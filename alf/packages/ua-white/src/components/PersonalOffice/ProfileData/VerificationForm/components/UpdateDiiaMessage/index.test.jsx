import { render } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { UpdateDiiaMessage } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockImplementation(() => ({
    t: (key) => key
  })),
  LocalizedLink: ({ to, children, ...props }) => (
    <a href={to} {...props}>
      {children}
    </a>
  )
}));

describe('UpdateDiiaMessage', () => {
  const diiaMethods = [{ value: 'diia' }];
  const nonDiiaMethods = [{ value: 'photo' }];

  it('renders nothing when updateDiiaMessage is not enabled', () => {
    useOtherSettings.mockReturnValue({
      updateDiiaMessage: { isEnabled: false }
    });
    useDeviceStore.mockReturnValue({ isIOS: false });

    const { container } = render(
      <UpdateDiiaMessage verificationMethods={diiaMethods} />
    );

    expect(container.firstChild).toBeNull();
  });

  it('renders Android link when device is not iOS and updateDiiaMessage is enabled', () => {
    useOtherSettings.mockReturnValue({
      updateDiiaMessage: {
        isEnabled: true,
        androidUrl: 'http://android-link',
        iosUrl: 'http://ios-link'
      }
    });
    useDeviceStore.mockReturnValue({ isIOS: false });

    const { getByText } = render(
      <UpdateDiiaMessage verificationMethods={diiaMethods} />
    );

    expect(
      getByText('web.documents.verification.notifications.link').closest('a')
    ).toHaveAttribute('href', 'http://android-link');
  });

  it('renders iOS link when device is iOS and updateDiiaMessage is enabled', () => {
    useOtherSettings.mockReturnValue({
      updateDiiaMessage: {
        isEnabled: true,
        androidUrl: 'http://android-link',
        iosUrl: 'http://ios-link'
      }
    });
    useDeviceStore.mockReturnValue({ isIOS: true });

    const { getByText } = render(
      <UpdateDiiaMessage verificationMethods={diiaMethods} />
    );

    expect(
      getByText('web.documents.verification.notifications.link').closest('a')
    ).toHaveAttribute('href', 'http://ios-link');
  });

  it('renders nothing if verificationMethods does not contain diia', () => {
    useOtherSettings.mockReturnValue({
      updateDiiaMessage: { isEnabled: true, androidUrl: 'a', iosUrl: 'b' }
    });
    useDeviceStore.mockReturnValue({ isIOS: false });

    const { container } = render(
      <UpdateDiiaMessage verificationMethods={nonDiiaMethods} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders nothing if verificationMethods is empty', () => {
    useOtherSettings.mockReturnValue({
      updateDiiaMessage: { isEnabled: true, androidUrl: 'a', iosUrl: 'b' }
    });
    useDeviceStore.mockReturnValue({ isIOS: false });

    const { container } = render(
      <UpdateDiiaMessage verificationMethods={[]} />
    );
    expect(container.firstChild).toBeNull();
  });
});
