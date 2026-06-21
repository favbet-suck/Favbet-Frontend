import { render } from '@testing-library/react';
import {
  useCurrencyConvertation,
  useGetCurrencySymbol,
  useGetFormattedAmount
} from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { progressBarStates } from '../../../../constants';
import {
  doubleNormalizedBsFundsBonus,
  normalizedCrmFundsBonusDetails
} from '../../../../mocks';
import ProgressTitle from './index';

jest.mock('@alf/uikit', () => ({
  AText: jest.fn(({ children, ...props }) => (
    <span data-role={props['data-role']} {...props}>
      {children}
    </span>
  )),
  Box: jest.fn(({ children }) => <div>{children}</div>)
}));

jest.mock('@namespace/common', () => ({
  useCurrencyConvertation: jest.fn(),
  useGetCurrencySymbol: jest.fn(),
  useGetFormattedAmount: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

describe('ProgressTitle', () => {
  const mockT = jest.fn();
  const mockUseI18n = useI18n as jest.Mock;
  const mockUseCurrencyConvertation = useCurrencyConvertation as jest.Mock;
  const mockUseGetCurrencySymbol = useGetCurrencySymbol as jest.Mock;
  const mockUseGetFormattedAmount = useGetFormattedAmount as jest.Mock;
  const mockGetCurrencySymbol = jest.fn();
  const mockGetFormattedAmount = jest.fn();
  const mockGetConvertedAmount = jest.fn();

  beforeEach(() => {
    mockT.mockImplementation((key: string, params?: unknown[]) =>
      params ? `${key}:${params.join(',')}` : key
    );
    mockUseI18n.mockReturnValue({ t: mockT });
    mockUseGetCurrencySymbol.mockReturnValue(mockGetCurrencySymbol);
    mockUseGetFormattedAmount.mockReturnValue(mockGetFormattedAmount);
    mockUseCurrencyConvertation.mockReturnValue({
      convertationEnabled: false,
      getConvertedAmount: mockGetConvertedAmount
    });
    mockGetCurrencySymbol.mockReturnValue('$');
    mockGetFormattedAmount.mockReturnValue('100.00');
    mockGetConvertedAmount.mockReturnValue({
      amounts: '100.00',
      currency: 'USD'
    });
    jest.clearAllMocks();
  });

  it('should render with CRM bonus data', () => {
    render(<ProgressTitle bonus={normalizedCrmFundsBonusDetails} />);

    expect(mockT).toHaveBeenCalled();
  });

  it('should call all required hooks', () => {
    render(<ProgressTitle bonus={normalizedCrmFundsBonusDetails} />);

    expect(mockUseI18n).toHaveBeenCalled();
    expect(mockUseGetCurrencySymbol).toHaveBeenCalled();
    expect(mockUseCurrencyConvertation).toHaveBeenCalled();
    expect(mockUseGetFormattedAmount).toHaveBeenCalled();
  });

  it('should render time over message for expired CRM bonus', () => {
    render(
      <ProgressTitle
        bonus={normalizedCrmFundsBonusDetails}
        status={progressBarStates.EXPIRED}
      />
    );

    expect(mockT).toHaveBeenCalledWith(
      'web.personaloffice.bonuses.wagered.timeOver'
    );
  });

  it('should not render time over message for expired BS bonus', () => {
    render(
      <ProgressTitle
        bonus={doubleNormalizedBsFundsBonus}
        status={progressBarStates.EXPIRED}
      />
    );

    expect(mockT).not.toHaveBeenCalledWith(
      'web.personaloffice.bonuses.wagered.timeOver'
    );
  });

  it('should render CRM bonus with percent translation', () => {
    render(<ProgressTitle bonus={normalizedCrmFundsBonusDetails} />);

    expect(mockT).toHaveBeenCalledWith(
      'web.personaloffice.bonuses.wagered.percent'
    );
    expect(mockT).toHaveBeenCalledWith(
      'web.personaloffice.bonuses.wagered.percent.value',
      expect.any(Array)
    );
  });

  it('should render BS bonus with title translation', () => {
    render(<ProgressTitle bonus={doubleNormalizedBsFundsBonus} />);

    expect(mockT).toHaveBeenCalledWith(
      'web.personaloffice.bonuses.wagered.title'
    );
  });

  it('should call currency and formatting hooks correctly', () => {
    render(<ProgressTitle bonus={normalizedCrmFundsBonusDetails} />);

    expect(mockGetCurrencySymbol).toHaveBeenCalledWith('USD');
    expect(mockGetConvertedAmount).toHaveBeenCalledWith({
      amount: '0',
      additionalFormatting: true,
      currency: 'USD'
    });
  });

  it('should render with currency conversion enabled', () => {
    mockUseCurrencyConvertation.mockReturnValue({
      convertationEnabled: true,
      getConvertedAmount: mockGetConvertedAmount
    });

    render(<ProgressTitle bonus={normalizedCrmFundsBonusDetails} />);

    expect(mockT).toHaveBeenCalledWith(
      'web.personaloffice.bonuses.wagered.percent.value',
      expect.arrayContaining([
        expect.any(Number),
        '100.00',
        expect.stringContaining('100.00 USD')
      ])
    );
  });
});
