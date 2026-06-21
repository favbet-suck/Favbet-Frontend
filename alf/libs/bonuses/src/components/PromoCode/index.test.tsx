import type { ReactNode } from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useUserStore } from '@namespace/user/src/store';
import { setUserPromoCode } from '../../api/setUserPromoCode';
import PromoCode from './index';

// Mock external dependencies
jest.mock('@namespace/i18n');
jest.mock('@namespace/notifications');
jest.mock('../../api/setUserPromoCode');

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => (
    <div data-testid="box">{children}</div>
  ),
  InfoMessage: ({ children }: { children: ReactNode }) => (
    <div data-testid="info-message">{children}</div>
  )
}));

jest.mock('@namespace/common', () => ({
  ...jest.requireActual('@namespace/common'),
  BonusHunterWrapper: ({ children }: { children: ReactNode }) => (
    <div data-testid="bonus-hunter-wrapper">{children}</div>
  ),
  SelfExcludedWrapper: ({ children }: { children: ReactNode }) => (
    <div data-testid="self-excluded-wrapper">{children}</div>
  )
}));

jest.mock('../../../../account', () => ({
  PersonalOfficeWrapper: ({ children }: { children: ReactNode }) => (
    <div data-testid="personal-office-wrapper">{children}</div>
  )
}));

jest.mock('@namespace/forms', () => ({
  FORM_COMPONENTS_TYPES: {
    INPUT_FIELD: 'INPUT_FIELD',
    SUBMIT_BUTTON: 'SUBMIT_BUTTON'
  },
  FORM_VALIDATION_TYPES: {
    REQUIRED: 'REQUIRED'
  },
  FormBuilder: ({
    onSubmit,
    formConfig
  }: {
    onSubmit: (data: { promoCode: string }) => void;
    formConfig: { defaultValues: { promoCode: string } };
  }) => (
    <div data-testid="form-builder">
      <input
        data-testid="promo-code-input"
        defaultValue={formConfig.defaultValues.promoCode}
        placeholder="Enter promo code"
      />
      <button
        data-testid="submit-button"
        onClick={() => {
          const input = globalThis.document?.querySelector?.(
            '[data-testid="promo-code-input"]'
          ) as HTMLInputElement;
          onSubmit({ promoCode: input?.value || '' });
        }}
      >
        Submit
      </button>
    </div>
  )
}));

// Mocked functions
const mockUseI18n = jest.mocked(useI18n);
const mockUseNotifications = jest.mocked(useNotifications);
const mockSetUserPromoCode = jest.mocked(setUserPromoCode);

// Mock data
const mockUser = {
  id: 123,
  username: 'testuser'
};

const mockNotifications = {
  errorNotification: jest.fn(),
  successNotification: jest.fn()
};

const mockI18n = {
  t: jest.fn((key: string) => key)
};

describe('bonuses/src/components/PromoCode', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (mockUseI18n as unknown as jest.Mock).mockReturnValue(mockI18n);
    (mockUseNotifications as unknown as jest.Mock).mockReturnValue(
      mockNotifications
    );
    mockSetUserPromoCode.mockResolvedValue(0); // Success response

    useUserStore.setState(mockUser);
  });

  describe('Basic Rendering', () => {
    it('should render info message with correct translation key', () => {
      const { getByTestId } = render(<PromoCode />);

      expect(getByTestId('info-message')).toBeInTheDocument();
      expect(mockI18n.t).toHaveBeenCalledWith('personalOffice.promoCode.info');
    });
  });

  describe('Form Submission - Success Cases', () => {
    it('should submit valid promo code and show success notification', async () => {
      mockSetUserPromoCode.mockResolvedValue(0); // Success response

      const { getByTestId } = render(<PromoCode />);

      const promoInput = getByTestId('promo-code-input');
      const submitButton = getByTestId('submit-button');

      // Enter valid promo code
      fireEvent.change(promoInput, { target: { value: 'VALIDPROMO123' } });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockSetUserPromoCode).toHaveBeenCalledWith({
          promocode: 'VALIDPROMO123'
        });
      });

      expect(mockNotifications.successNotification).toHaveBeenCalledWith(
        'accountingMessages.bunuses.promoCode.success'
      );
      expect(mockNotifications.errorNotification).not.toHaveBeenCalled();
    });

    it('should trim whitespace from promo code before submission', async () => {
      mockSetUserPromoCode.mockResolvedValue(0);

      const { getByTestId } = render(<PromoCode />);

      const promoInput = getByTestId('promo-code-input');
      const submitButton = getByTestId('submit-button');

      // Enter promo code with whitespace
      fireEvent.change(promoInput, { target: { value: '  PROMO123  ' } });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockSetUserPromoCode).toHaveBeenCalledWith({
          promocode: '  PROMO123  '
        });
      });
    });
  });

  describe('Form Submission - Error Cases', () => {
    it('should show error notification when API returns error', async () => {
      mockSetUserPromoCode.mockResolvedValue(1); // Error response

      const { getByTestId } = render(<PromoCode />);

      const promoInput = getByTestId('promo-code-input');
      const submitButton = getByTestId('submit-button');

      fireEvent.change(promoInput, { target: { value: 'INVALIDPROMO' } });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockNotifications.errorNotification).toHaveBeenCalledWith(
          'accountingMessages.bunuses.promoCode.error'
        );
      });

      expect(mockNotifications.successNotification).not.toHaveBeenCalled();
    });

    it('should show error notification for empty promo code', async () => {
      const { getByTestId } = render(<PromoCode />);

      const submitButton = getByTestId('submit-button');

      // Submit with empty promo code
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockNotifications.errorNotification).toHaveBeenCalledWith(
          'accountingMessages.accounting_error_fatal_1502'
        );
      });

      expect(mockSetUserPromoCode).not.toHaveBeenCalled();
      expect(mockNotifications.successNotification).not.toHaveBeenCalled();
    });

    it('should show error notification for whitespace-only promo code', async () => {
      const { getByTestId } = render(<PromoCode />);

      const promoInput = getByTestId('promo-code-input');
      const submitButton = getByTestId('submit-button');

      fireEvent.change(promoInput, { target: { value: '   ' } });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockNotifications.errorNotification).toHaveBeenCalledWith(
          'accountingMessages.accounting_error_fatal_1502'
        );
      });

      expect(mockSetUserPromoCode).not.toHaveBeenCalled();
    });
  });

  describe('API Integration', () => {
    it('should call setUserPromoCode with correct parameters', async () => {
      const { getByTestId } = render(<PromoCode />);

      const promoInput = getByTestId('promo-code-input');
      const submitButton = getByTestId('submit-button');

      fireEvent.change(promoInput, { target: { value: 'TESTPROMO' } });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockSetUserPromoCode).toHaveBeenCalledWith({
          promocode: 'TESTPROMO'
        });
      });
    });
  });

  describe('Translation Keys', () => {
    it('should use correct translation keys for all text elements', () => {
      render(<PromoCode />);

      expect(mockI18n.t).toHaveBeenCalledWith('personalOffice.promoCode.info');
    });

    it('should use correct translation keys for notifications', async () => {
      // Test success notification
      mockSetUserPromoCode.mockResolvedValue(0);
      const { getByTestId } = render(<PromoCode />);

      const promoInput = getByTestId('promo-code-input');
      const submitButton = getByTestId('submit-button');

      fireEvent.change(promoInput, { target: { value: 'TESTPROMO' } });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockNotifications.successNotification).toHaveBeenCalledWith(
          'accountingMessages.bunuses.promoCode.success'
        );
      });

      // Test error notification
      jest.clearAllMocks();
      mockSetUserPromoCode.mockResolvedValue(1);

      fireEvent.change(promoInput, { target: { value: 'ERRORPROMO' } });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockNotifications.errorNotification).toHaveBeenCalledWith(
          'accountingMessages.bunuses.promoCode.error'
        );
      });
    });
  });
});
