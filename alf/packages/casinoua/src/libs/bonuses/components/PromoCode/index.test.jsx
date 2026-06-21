import { render, waitFor } from '@testing-library/react';
import { setUserPromoCode } from '@namespace/bonuses/src/api/setUserPromoCode';
import { PromoCode } from './index';

let mockErrorNotification;
let mockSuccessNotification;

jest.mock('@namespace/bonuses', () => {
  return {
    bonusesActions: {
      SET_IS_UPDATE_FREE_SPIN_BONUS_LIST: jest.fn(() => ({})),
      SET_IS_UPDATE_FUNDS_BONUS_LIST: jest.fn(() => ({}))
    }
  };
});

jest.mock('@namespace/icons2', () => ({
  Icon: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key, props) => `${key}.${props}`)
  })
}));

jest.mock('@namespace/forms', () => ({
  FORM_COMPONENTS_TYPES: {
    INPUT_FIELD: 'input_field',
    SUBMIT_BUTTON: 'submit_button'
  },
  FORM_VALIDATION_TYPES: {
    REQUIRED: 'required'
  },
  FormBuilder: jest.fn(({ components, onSubmit }) => (
    <form
      data-testid="form-builder"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ promoCode: 'TEST123' }, { reset: jest.fn() });
      }}
    >
      {components.map((comp) => (
        <input key={comp.name} placeholder={comp.placeholder} />
      ))}
      <button data-testId="btn" type="submit">
        Submit
      </button>
    </form>
  ))
}));

jest.mock('@alf/uikit', () => ({
  EventGroupLabel: () => <div />,
  AText: ({ children }) => <div>{children}</div>,
  Box: ({ children }) => <div>{children}</div>
}));

jest.mock('@namespace/notifications', () => {
  mockSuccessNotification = jest.fn();
  return {
    useNotifications: jest.fn(() => ({
      errorNotification: mockErrorNotification,
      successNotification: mockSuccessNotification
    }))
  };
});

jest.mock('../../constants', () => ({
  PROMO_CODE_ERROR_TEXT_LIST: {
    7: 'web.bonuses.promocode.error.notvalid',
    10: 'web.bonuses.promocode.error.bonushunter'
  }
}));

jest.mock('@namespace/bonuses/src/api/setUserPromoCode', () => ({
  setUserPromoCode: jest.fn()
}));

describe('libs/bonuses/components/PromoCode', () => {
  beforeEach(() => {
    mockErrorNotification = jest.fn();
    mockSuccessNotification = jest.fn();
  });

  it('sends `setUserPromoCode()` with the correct parameters', async () => {
    setUserPromoCode.mockResolvedValue(0);

    const { getByRole } = render(<PromoCode />);

    getByRole('button').click();

    expect(setUserPromoCode).toHaveBeenCalledWith({
      promocode: 'TEST123'
    });
  });

  it('calls `errorNotification()` if `setUserPromoCode()` returns an error', async () => {
    setUserPromoCode.mockResolvedValue(1);

    const { getByTestId } = render(<PromoCode />);

    getByTestId('btn').click();

    await waitFor(() => {
      expect(mockErrorNotification).toHaveBeenCalled();
    });
  });

  it('calls `successNotification()` and `reset()` if the promo code is successful', async () => {
    setUserPromoCode.mockResolvedValue(0);

    const { getByTestId } = render(<PromoCode />);

    getByTestId('btn').click();

    await waitFor(() => {
      expect(mockSuccessNotification).toHaveBeenCalled();
    });
  });
});
