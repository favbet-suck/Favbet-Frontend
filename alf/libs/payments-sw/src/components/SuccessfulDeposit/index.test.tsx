import { fireEvent, render, waitFor } from '@testing-library/react';
import { useConfig } from '@namespace/cms';
import {
  getSessionStorageValue,
  removeSessionStorageItem,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { useGoPrevPageBeforeDep } from '../../hooks';
import { SuccessfulDeposit } from './index';

let mockUseLogAmplitude: jest.Mock;
let mockUseLogDepositAnalytics: jest.Mock;

jest.mock('@namespace/analytics', () => {
  mockUseLogAmplitude = jest.fn();
  return {
    useLogAmplitude: jest.fn().mockImplementation(() => mockUseLogAmplitude),
    LOG_ACTIONS: { DEPOSIT_SUCCESS_PAGE_OPEN: 'DEPOSIT_SUCCESS_PAGE_OPEN' },
    DEPOSIT_STATUSES: { COMPLETED: 'COMPLETED' }
  };
});

jest.mock('@namespace/cms', () => ({
  useConfig: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  getSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  SESSION_STORAGE_KEYS: {
    DEPOSIT_DATA: 'DEPOSIT_DATA'
  },
  COLOR_SCHEME_DARK: 'dark'
}));

jest.mock('@namespace/snippets', () => ({
  HTMLSnippet: jest.fn(() => <div>HTMLSnippet</div>)
}));

jest.mock('../../hooks', () => ({
  useGoPrevPageBeforeDep: jest.fn()
}));

jest.mock('../../hooks/useLogDepositAnalytics', () => {
  mockUseLogDepositAnalytics = jest.fn();
  return {
    useLogDepositAnalytics: jest
      .fn()
      .mockImplementation(() => mockUseLogDepositAnalytics)
  };
});

describe('SuccessfulDeposit', () => {
  const mockUseConfig = useConfig as jest.MockedFunction<typeof useConfig>;
  const mockGetSessionStorageValue =
    getSessionStorageValue as jest.MockedFunction<
      typeof getSessionStorageValue
    >;
  const mockRemoveSessionStorageItem =
    removeSessionStorageItem as jest.MockedFunction<
      typeof removeSessionStorageItem
    >;
  const mockUseGoPrevPageBeforeDep =
    useGoPrevPageBeforeDep as jest.MockedFunction<
      typeof useGoPrevPageBeforeDep
    >;

  it('calls logAmplitude with correct parameters on mount if deposit data is present', async () => {
    const mockDepositData = {
      userId: 'user123',
      serviceId: 'service456',
      amount: 100
    };
    mockGetSessionStorageValue.mockReturnValue(mockDepositData);
    mockUseConfig.mockReturnValue({ config: { snippetId: 'snippet123' } });
    mockUseGoPrevPageBeforeDep.mockReturnValue(jest.fn());

    render(<SuccessfulDeposit id="service123" />);

    await waitFor(() => {
      expect(mockUseLogAmplitude).toHaveBeenCalledWith({
        actionName: 'DEPOSIT_SUCCESS_PAGE_OPEN',
        attributes: {
          service_id: 'service456',
          user_id: 'user123',
          amount: 100
        }
      });
    });

    expect(mockRemoveSessionStorageItem).toHaveBeenCalledWith(
      SESSION_STORAGE_KEYS.DEPOSIT_DATA
    );
  });

  it('renders HTMLSnippet component if snippetId is provided', () => {
    mockUseConfig.mockReturnValue({ config: { snippetId: 'snippet123' } });
    mockUseGoPrevPageBeforeDep.mockReturnValue(jest.fn());

    const { getByText } = render(<SuccessfulDeposit id="service123" />);

    expect(getByText('HTMLSnippet')).toBeInTheDocument();
  });

  it('does not render HTMLSnippet component if snippetId is not provided', () => {
    mockUseConfig.mockReturnValue({ config: { snippetId: '' } });
    mockUseGoPrevPageBeforeDep.mockReturnValue(jest.fn());

    const { queryByText } = render(<SuccessfulDeposit id="service123" />);

    expect(queryByText('HTMLSnippet')).not.toBeInTheDocument();
  });

  it('calls onClose function when close icon is clicked', () => {
    const mockOnClose = jest.fn();
    mockUseGoPrevPageBeforeDep.mockReturnValue(mockOnClose);
    mockUseConfig.mockReturnValue({ config: { snippetId: 'snippet123' } });

    const { container } = render(<SuccessfulDeposit id="service123" />);

    const closeIcon = container.querySelector('[data-role="close-icon"]');

    if (closeIcon) {
      fireEvent.click(closeIcon);
    }

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('does not call logAmplitude if no deposit data is present', async () => {
    mockGetSessionStorageValue.mockReturnValue(null);
    mockUseConfig.mockReturnValue({ config: { snippetId: 'snippet123' } });
    mockUseGoPrevPageBeforeDep.mockReturnValue(jest.fn());

    render(<SuccessfulDeposit id="service123" />);

    expect(mockUseLogAmplitude).not.toHaveBeenCalled();
  });
});
