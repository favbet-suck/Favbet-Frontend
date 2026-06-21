import { useEffect } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import {
  StepperProvider,
  useStepperCtxActions,
  useStepperCtxStore
} from '@namespace/common';
import { useHistory } from '@namespace/router';
import { AttemptsExceeded } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('@namespace/auth', () => ({
  useTimer: jest.fn(({ defaultValue }) => ({ timer: defaultValue }))
}));

const InitStepperData = ({ children }) => {
  const { SET_FORM_DATA, SET_ERROR_CODE } = useStepperCtxActions();
  const formData = useStepperCtxStore('formData');

  useEffect(() => {
    SET_ERROR_CODE('', false);
    SET_FORM_DATA({
      phone: { number: '+380501234567' },
      expiration: 300000
    });
  }, [SET_FORM_DATA, SET_ERROR_CODE]);

  if (!formData?.phone?.number) {
    return null;
  }

  return children;
};

const StepperStateProbe = () => {
  const activeStep = useStepperCtxStore('activeStep');
  const errorCode = useStepperCtxStore('errorCode');
  const error = useStepperCtxStore('error');

  return (
    <div>
      <div data-testid="activeStep">{String(activeStep)}</div>
      <div data-testid="errorCode">{String(errorCode)}</div>
      <div data-testid="error">{String(error)}</div>
    </div>
  );
};

describe('AttemptsExceeded', () => {
  const mockPush = jest.fn();
  const mockForgotPassword = '/forgot-password';

  beforeEach(() => {
    mockPush.mockClear();
    useHistory.mockReturnValue({ push: mockPush });
    useGeneralRoutes.mockReturnValue({ forgotPassword: mockForgotPassword });
  });

  const renderWithStepper = () =>
    render(
      <StepperProvider>
        <InitStepperData>
          <>
            <AttemptsExceeded />
            <StepperStateProbe />
          </>
        </InitStepperData>
      </StepperProvider>
    );

  it('dispatches setErrorCodeAction with correct parameters when email button is clicked', async () => {
    renderWithStepper();

    const emailButton = await screen.findByText(
      'web.forgotpassword.phone.buttonemail'
    );

    fireEvent.click(emailButton);

    expect(screen.getByTestId('activeStep').textContent).toBe('1');
    expect(screen.getByTestId('errorCode').textContent).toBe('');
    expect(screen.getByTestId('error').textContent).toBe('false');
  });

  it('redirects to forgot password page with correct tab parameter when email button is clicked', async () => {
    renderWithStepper();

    const emailButton = await screen.findByText(
      'web.forgotpassword.phone.buttonemail'
    );

    fireEvent.click(emailButton);

    expect(mockPush).toHaveBeenCalledWith('/forgot-password?tab=0');
  });
});
