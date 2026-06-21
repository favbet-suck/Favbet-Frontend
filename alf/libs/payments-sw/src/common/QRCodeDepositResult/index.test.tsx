import { fireEvent, render } from '@testing-library/react';
import { QRCodeDepositResult } from './index';
import QRCode from './QRCode';
import TrxInfo from './TrxInfo';

jest.mock('./QRCode', () =>
  jest.fn(({ showTransactionInfo }) => (
    <div data-testid="QRCode">
      <button
        data-testid="show-transaction-info-btn"
        onClick={showTransactionInfo}
      />
    </div>
  ))
);
jest.mock('./TrxInfo', () => jest.fn(() => <div data-testid="TrxInfo" />));

describe('QRCodeDepositResult', () => {
  const defaultProps = {
    formData: { key: 'value' },
    operationId: '12345'
  };

  it('should render QRCode initially', () => {
    const { getByTestId } = render(<QRCodeDepositResult {...defaultProps} />);

    const qRCodeComponent = getByTestId('QRCode');

    expect(qRCodeComponent).toBeInTheDocument();
  });

  it('should pass correct props to QRCode', () => {
    render(<QRCodeDepositResult {...defaultProps} />);

    expect(QRCode).toHaveBeenCalledWith(
      expect.objectContaining({
        formData: defaultProps.formData,
        showTransactionInfo: expect.any(Function)
      }),
      undefined
    );
  });

  it('should not render TrxInfo initially', () => {
    const { queryByTestId } = render(<QRCodeDepositResult {...defaultProps} />);

    const trxInfoComponent = queryByTestId('TrxInfo');

    expect(trxInfoComponent).not.toBeInTheDocument();
  });

  it('should not render QRCode after showing TrxInfo', () => {
    const { getByTestId, queryByTestId } = render(
      <QRCodeDepositResult {...defaultProps} />
    );

    fireEvent.click(getByTestId('show-transaction-info-btn'));

    const qRCodeComponent = queryByTestId('QRCode');

    expect(qRCodeComponent).not.toBeInTheDocument();
  });

  it('should pass correct operationId to TrxInfo', () => {
    const { getByTestId } = render(<QRCodeDepositResult {...defaultProps} />);

    fireEvent.click(getByTestId('show-transaction-info-btn'));

    expect(TrxInfo).toHaveBeenCalledWith(
      expect.objectContaining({ operationId: defaultProps.operationId }),
      undefined
    );
  });
});
