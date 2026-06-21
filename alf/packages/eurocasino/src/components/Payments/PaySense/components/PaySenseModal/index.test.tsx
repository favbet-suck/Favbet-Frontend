import type { JSX } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { PaySenseModal } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  }),
  LocalizedLink: ({
    children,
    ...props
  }: {
    children: JSX.Element[];
    props: object;
  }) => <a {...props}>{children}</a>
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('@alf/uikit', () => ({
  Overlay: ({
    children,
    ...props
  }: {
    children: JSX.Element[];
    props: object;
  }) => (
    <div data-testid="overlay" {...props}>
      {children}
    </div>
  ),
  Box: ({ children, ...props }: { children: JSX.Element[]; props: object }) => (
    <div {...props}>{children}</div>
  ),
  AText: ({
    children,
    ...props
  }: {
    children: JSX.Element[];
    props: object;
  }) => <span {...props}>{children}</span>,
  Button: ({
    children,
    ...props
  }: {
    children: JSX.Element[];
    props: object;
  }) => <button {...props}>{children}</button>
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({ onClick, ...props }: { onClick: () => void; props: object }) => (
    <span data-testid="close-icon" onClick={onClick} {...props} />
  )
}));

jest.mock('../Divider', () => ({
  Divider: () => <div data-testid="divider" />
}));

describe('PaySenseModal', () => {
  const qrCodeImage = 'test-image';
  const redirectUrl = '/test-url';
  const hideModal = jest.fn();

  it('should render modal with title', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: false
    });

    const { getByText } = render(
      <PaySenseModal
        qrCodeImage={qrCodeImage}
        redirectUrl={redirectUrl}
        hideModal={hideModal}
      />
    );

    const title = getByText('web.personaloffice.balance.paysense.popup.title');

    expect(title).toBeInTheDocument();
  });

  it('should render modal with notification', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: false
    });

    const { getByText } = render(
      <PaySenseModal
        qrCodeImage={qrCodeImage}
        redirectUrl={redirectUrl}
        hideModal={hideModal}
      />
    );

    const notification = getByText(
      'web.personaloffice.balance.paysense.popup.notification'
    );

    expect(notification).toBeInTheDocument();
  });

  it('should render QR code with correct src', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: false
    });

    const { getByAltText } = render(
      <PaySenseModal
        qrCodeImage={qrCodeImage}
        redirectUrl={redirectUrl}
        hideModal={hideModal}
      />
    );

    const qrCode = getByAltText('QR Code');

    expect(qrCode).toHaveAttribute('src', expect.stringContaining(qrCodeImage));
  });

  it('should call hideModal when close icon is clicked', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: false
    });

    const { getByTestId } = render(
      <PaySenseModal
        qrCodeImage={qrCodeImage}
        redirectUrl={redirectUrl}
        hideModal={hideModal}
      />
    );

    const closeIcon = getByTestId('close-icon');

    fireEvent.click(closeIcon);

    expect(hideModal).toHaveBeenCalled();
  });

  it('should render divider on mobile', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: true
    });

    const { getByTestId } = render(
      <PaySenseModal
        qrCodeImage={qrCodeImage}
        redirectUrl={redirectUrl}
        hideModal={hideModal}
      />
    );

    const divider = getByTestId('divider');

    expect(divider).toBeInTheDocument();
  });

  it('should render button on mobile', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: true
    });

    const { getByText } = render(
      <PaySenseModal
        qrCodeImage={qrCodeImage}
        redirectUrl={redirectUrl}
        hideModal={hideModal}
      />
    );

    const button = getByText(
      'web.personaloffice.balance.paysense.button.label'
    );

    expect(button).toBeInTheDocument();
  });

  it('should not render divider on desktop', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: false
    });

    const { queryByTestId } = render(
      <PaySenseModal
        qrCodeImage={qrCodeImage}
        redirectUrl={redirectUrl}
        hideModal={hideModal}
      />
    );

    const divider = queryByTestId('divider');

    expect(divider).not.toBeInTheDocument();
  });

  it('should not render button on desktop', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: false
    });

    const { queryByText } = render(
      <PaySenseModal
        qrCodeImage={qrCodeImage}
        redirectUrl={redirectUrl}
        hideModal={hideModal}
      />
    );

    const button = queryByText(
      'web.personaloffice.balance.paysense.button.label'
    );

    expect(button).not.toBeInTheDocument();
  });
});
