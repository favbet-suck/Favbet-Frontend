import { fireEvent, render } from '@testing-library/react';
import QRCode from './index';

jest.mock('@namespace/user', () => ({
  useShowQuickDeposit: jest.fn()
}));

describe('QRCode', () => {
  const execCommandMock = jest.fn().mockReturnValue(true);

  beforeEach(() => {
    document.execCommand = execCommandMock;
  });

  it('renders correctly with empty formData', () => {
    const { container } = render(<QRCode />);
    expect(container).toMatchSnapshot();
  });

  it('renders QR code image and text when formData is provided', () => {
    const formData = {
      qrCode: 'sampleCode',
      qrCodeImage: 'base64ImageString'
    };
    const { container } = render(<QRCode formData={formData} />);
    expect(container).toMatchSnapshot();
  });

  it('renders tooltip when copying is triggered', async () => {
    jest.useFakeTimers();
    const { getByText, container } = render(
      <QRCode formData={{ qrCode: '123' }} />
    );
    const button = getByText('balance.deposit.qrcode.btn.title');

    fireEvent.click(button);
    jest.runAllTimers();

    expect(container).toMatchSnapshot();
    jest.useRealTimers();
  });

  it('calls navigator.clipboard when copying', async () => {
    Object.assign(navigator, {
      clipboard: {
        writeText: jest.fn().mockResolvedValueOnce(undefined)
      }
    });
    const { getByText } = render(<QRCode formData={{ qrCode: '123' }} />);
    const button = getByText('balance.deposit.qrcode.btn.title');

    fireEvent.click(button);

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('123');
  });

  it('handles click event on transaction info link', () => {
    const showTransactionInfo = jest.fn();
    const { getByText } = render(
      <QRCode showTransactionInfo={showTransactionInfo} />
    );

    fireEvent.click(getByText('balance.deposit.qrcode.info.text1'));

    expect(showTransactionInfo).toHaveBeenCalledTimes(1);
  });
});
