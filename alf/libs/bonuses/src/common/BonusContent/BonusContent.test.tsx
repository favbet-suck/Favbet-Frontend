import { render, screen } from '@testing-library/react';
import { formatAmount } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { HTMLSnippet } from '@namespace/snippets';
import { doubleNormalizedBsFundsBonus } from '../../mocks';
import { formatBonusValue } from '../../utils/formatBonusValue';
import { getMacrosData } from '../../utils/getMacrosData';
import BonusContent from './BonusContent';

jest.mock('@namespace/common', () => ({
  formatAmount: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('@namespace/snippets', () => ({
  HTMLSnippet: jest.fn(() => <div data-testid="html-snippet" />)
}));

jest.mock('../../utils/formatBonusValue', () => ({
  formatBonusValue: jest.fn()
}));

jest.mock('../../utils/getMacrosData', () => ({
  getMacrosData: jest.fn()
}));

describe('BonusContent', () => {
  const mockUseI18n = useI18n as jest.Mock;
  const mockGetMacrosData = getMacrosData as jest.Mock;
  const mockFormatBonusValue = formatBonusValue as jest.Mock;
  const mockFormatAmount = formatAmount as jest.Mock;
  const mockHTMLSnippet = HTMLSnippet as jest.Mock;

  const mockBonusDetails = {
    ...doubleNormalizedBsFundsBonus,
    bonusContent: '<p>Bonus content with {bonus_amount}</p>',
    bonusContentId: 'test-snippet-id'
  };

  const mockMacrosData = {
    bonus_amount: 10.5,
    currency: 'USD',
    multiplier_wager: 10
  };

  beforeEach(() => {
    mockUseI18n.mockReturnValue({ timezone: 'UTC' });
    mockGetMacrosData.mockReturnValue(mockMacrosData);
    mockFormatBonusValue.mockImplementation((value) => String(value));
    mockFormatAmount.mockImplementation((value) => value);
    jest.clearAllMocks();
  });

  it('should render HTMLSnippet component', () => {
    render(<BonusContent bonusDetails={mockBonusDetails} />);

    expect(screen.getByTestId('html-snippet')).toBeInTheDocument();
  });

  it('should pass correct props to HTMLSnippet', () => {
    render(<BonusContent bonusDetails={mockBonusDetails} />);

    expect(mockHTMLSnippet).toHaveBeenCalledWith(
      expect.objectContaining({
        'data-role': 'bonus-details-content',
        snippetId: 'test-snippet-id',
        transform: expect.any(Function)
      }),
      undefined
    );
  });

  it('should call getMacrosData with correct parameters', () => {
    render(<BonusContent bonusDetails={mockBonusDetails} />);

    expect(mockGetMacrosData).toHaveBeenCalledWith(mockBonusDetails, 'UTC');
  });

  it('should call useI18n to get timezone', () => {
    render(<BonusContent bonusDetails={mockBonusDetails} />);

    expect(mockUseI18n).toHaveBeenCalled();
  });

  describe('Transform Function', () => {
    it('should create transform function that replaces known macros', () => {
      render(<BonusContent bonusDetails={mockBonusDetails} />);

      // Get the transform function passed to HTMLSnippet
      const transformCall = mockHTMLSnippet.mock.calls[0][0];
      const transformFunction = transformCall.transform;

      // Test the transform function directly
      const result = transformFunction(
        'Amount: {bonus_amount}, Currency: {currency}'
      );
      expect(result).toContain('10.5');
      expect(result).toContain('USD');
    });

    it('should leave unknown macros unchanged', () => {
      render(<BonusContent bonusDetails={mockBonusDetails} />);

      const transformCall = mockHTMLSnippet.mock.calls[0][0];
      const transformFunction = transformCall.transform;

      const result = transformFunction('Unknown: {unknown_macro}');
      expect(result).toContain('{unknown_macro}');
    });

    it('should use formatAmount when needToValidAmounts is true', () => {
      mockFormatAmount.mockReturnValue(10.5);

      render(
        <BonusContent
          bonusDetails={mockBonusDetails}
          needToValidAmounts={true}
        />
      );

      const transformCall = mockHTMLSnippet.mock.calls[0][0];
      const transformFunction = transformCall.transform;

      transformFunction('Amount: {bonus_amount}');

      expect(mockFormatAmount).toHaveBeenCalledWith(10.5, {
        amountMaxFactor: 8,
        amountMinFactor: 0
      });
    });

    it('should not use formatAmount when needToValidAmounts is false', () => {
      render(
        <BonusContent
          bonusDetails={mockBonusDetails}
          needToValidAmounts={false}
        />
      );

      const transformCall = mockHTMLSnippet.mock.calls[0][0];
      const transformFunction = transformCall.transform;

      transformFunction('Amount: {bonus_amount}');

      expect(mockFormatAmount).not.toHaveBeenCalled();
    });

    it('should handle empty string input gracefully', () => {
      render(<BonusContent bonusDetails={mockBonusDetails} />);

      const transformCall = mockHTMLSnippet.mock.calls[0][0];
      const transformFunction = transformCall.transform;

      expect(() => {
        const result = transformFunction('');
        expect(result).toBe('');
      }).not.toThrow();
    });

    it('should use default needToValidAmounts=false when not provided', () => {
      render(<BonusContent bonusDetails={mockBonusDetails} />);

      expect(mockFormatAmount).not.toHaveBeenCalled();
    });
  });
});
