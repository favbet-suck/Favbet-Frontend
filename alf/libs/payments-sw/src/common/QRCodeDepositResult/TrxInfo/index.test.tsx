import { fireEvent, render } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { useHistory } from '@namespace/router';
import TrxInfo from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('@namespace/icons2', () => ({
  Image: jest.fn(({ name }) => <div data-testid={`image-${name}`} />)
}));

jest.mock('@alf/uikit', () => ({
  AText: jest.fn(({ children }) => <div>{children}</div>),
  Box: jest.fn(({ children }) => <div>{children}</div>),
  Button: jest.fn(({ onClick, children }) => (
    <button data-testid="deposit-button" onClick={onClick}>
      {children}
    </button>
  ))
}));

describe('TrxInfo', () => {
  const pushMock = jest.fn();

  beforeEach(() => {
    (useHistory as jest.Mock).mockReturnValue({ push: pushMock });
    (useGeneralRoutes as jest.Mock).mockReturnValue({ swDeposit: '/deposit' });
  });

  it('should render operationId when provided', () => {
    const { getByText } = render(<TrxInfo operationId="12345" />);

    expect(getByText('12345')).toBeInTheDocument();
  });

  it('should render the pending image', () => {
    const { getByTestId } = render(<TrxInfo />);

    expect(getByTestId('image-general/pending')).toBeInTheDocument();
  });

  it('should render the deposit button', () => {
    const { getByTestId } = render(<TrxInfo />);

    expect(getByTestId('deposit-button')).toBeInTheDocument();
  });

  it('should redirect to deposit page when the button is clicked', () => {
    const { getByTestId } = render(<TrxInfo />);

    fireEvent.click(getByTestId('deposit-button'));

    expect(pushMock).toHaveBeenCalledWith('/deposit');
  });
});
