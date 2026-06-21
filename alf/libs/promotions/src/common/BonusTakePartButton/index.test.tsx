import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Button } from '@alf/uikit';
import { useUserStore } from '@namespace/user/src/store';
import { addBonusParticipant } from '../../api/addBonusParticipant';
import { BonusTakePartButton } from './index';

type AddBonusResponse =
  | { status: 'success'; data: { bonusInstanceId: number } }
  | { status: 'error'; errorCode: string };

const mockPush = jest.fn();
const mockSuccessNotification = jest.fn();
const mockErrorNotification = jest.fn();

jest.mock('@alf/uikit', () => ({
  Button: jest.fn(
    ({
      children,
      onClick,
      disabled
    }: {
      children: React.ReactNode;
      onClick?: () => void;
      disabled?: boolean;
    }) => (
      <button
        onClick={onClick}
        disabled={disabled}
        data-testid="take-part-button"
      >
        {children}
      </button>
    )
  )
}));

jest.mock('@namespace/router', () => ({
  useHistory: () => ({
    push: mockPush
  })
}));

jest.mock('@namespace/common', () => ({
  REDIRECT_PARAM: 'redirectUrl='
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    login: '/login',
    promotions: '/promotions'
  })
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: () => ({
    successNotification: mockSuccessNotification,
    errorNotification: mockErrorNotification
  })
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {
    PROMOS_BONUS_TAKE_PART: 'PROMOS_BONUS_TAKE_PART'
  },
  useLogAmplitude: () => jest.fn()
}));

jest.mock('../../api/addBonusParticipant', () => ({
  addBonusParticipant: jest.fn()
}));

describe('BonusTakePartButton', () => {
  const mockOnSuccessTakePart = jest.fn();

  const defaultProps = {
    bonusSource: 'bs',
    bonusTemplateId: '123',
    promoId: 'promo-name',
    onSuccessTakePart: mockOnSuccessTakePart,
    isDisable: false
  };

  const mockUserLoggedIn = {
    id: 123,
    role: 'user',
    isLoggedIn: true
  };

  const mockUserGuest = {
    id: undefined,
    role: 'guest',
    isLoggedIn: false
  };

  const renderComponent = (props = {}) =>
    render(<BonusTakePartButton {...defaultProps} {...props} />);

  beforeEach(() => {
    jest.clearAllMocks();
    useUserStore.setState(mockUserGuest);
  });

  it('should render button with correct text', () => {
    useUserStore.setState(mockUserLoggedIn);

    renderComponent();

    expect(screen.getByTestId('take-part-button')).toHaveTextContent(
      'web.bonuses.button.takepart'
    );
  });

  it('should redirect to login if user is not logged in', () => {
    useUserStore.setState(mockUserGuest);

    renderComponent();

    fireEvent.click(screen.getByTestId('take-part-button'));

    expect(mockPush).toHaveBeenCalledWith(
      '/login?redirectUrl=/promotions/bonuses/all'
    );
  });

  it('should call addBonusParticipant and handle success flow', async () => {
    useUserStore.setState(mockUserLoggedIn);

    (addBonusParticipant as jest.Mock).mockResolvedValue({
      status: 'success',
      data: { bonusInstanceId: 777 }
    } satisfies AddBonusResponse);

    renderComponent();

    fireEvent.click(screen.getByTestId('take-part-button'));

    await waitFor(() => {
      expect(mockPush).not.toHaveBeenCalled();
      expect(addBonusParticipant).toHaveBeenCalledWith({
        bonusTemplateId: '123',
        bonusSource: 'bs'
      });
    });

    expect(mockSuccessNotification).toHaveBeenCalledWith(
      'web.bonuses.userparticipation.success'
    );
    expect(mockOnSuccessTakePart).toHaveBeenCalledWith(777);
  });

  it('should show error notification on api error', async () => {
    useUserStore.setState(mockUserLoggedIn);

    (addBonusParticipant as jest.Mock).mockResolvedValue({
      status: 'error',
      errorCode: 'ERROR'
    } satisfies AddBonusResponse);

    renderComponent();

    fireEvent.click(screen.getByTestId('take-part-button'));

    await waitFor(() => {
      expect(mockErrorNotification).toHaveBeenCalledWith(
        'web.bonuses.userparticipation.error'
      );
    });
  });

  it('should set processing state while request is in progress', async () => {
    useUserStore.setState(mockUserLoggedIn);

    let resolvePromise!: (value: AddBonusResponse) => void;

    (addBonusParticipant as jest.Mock).mockReturnValue(
      new Promise<AddBonusResponse>((resolve) => {
        resolvePromise = resolve;
      })
    );

    renderComponent();

    fireEvent.click(screen.getByTestId('take-part-button'));

    await waitFor(() => {
      const lastCall = (Button as unknown as jest.Mock).mock.calls.at(-1);
      expect(lastCall?.[0]).toEqual(
        expect.objectContaining({ processing: true })
      );
    });

    resolvePromise({
      status: 'success',
      data: { bonusInstanceId: 1 }
    });
  });

  it('should disable button when isDisable is true', () => {
    useUserStore.setState(mockUserLoggedIn);

    renderComponent({ isDisable: true });

    const lastCall = (Button as unknown as jest.Mock).mock.calls.at(-1);
    expect(lastCall?.[0]).toEqual(expect.objectContaining({ disabled: true }));
  });
});
