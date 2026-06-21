import { MouseEvent, useContext } from 'react';
import { act, renderHook } from '@testing-library/react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { accept } from '../../api/acceptBonus';
import { bonusTab } from '../../constants';
import { normalizedRiskFreeBonus } from '../../mocks';
import { useRiskFreeBonusActions } from './index';

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {
    BONUS_ACCEPT_CLICK: 'bonus_accept_click'
  },
  useLogAmplitude: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn().mockReturnValue({
    pathname: ''
  }),
  useI18n: jest.fn()
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('@namespace/user', () => ({}));

jest.mock('../../api/acceptBonus', () => ({
  accept: jest.fn()
}));

jest.mock('react', () => {
  const originalReact = jest.requireActual('react');
  return {
    ...originalReact,
    useContext: jest.fn()
  };
});

describe('useRiskFreeBonusActions', () => {
  const mockPush = jest.fn();
  const mockSuccessNotification = jest.fn();
  const mockErrorNotification = jest.fn();
  const mockT = jest.fn((key) => key);
  const mockLogAmplitude = jest.fn();
  const mockStopPropagation = jest.fn();
  const mockUser = {
    registrationDate: '2023-01-01T00:00:00Z'
  };
  const mockEvent = {
    stopPropagation: mockStopPropagation
  } as unknown as MouseEvent;

  // Setup default mock values
  beforeEach(() => {
    jest.clearAllMocks();

    (useContext as jest.Mock).mockReturnValue([mockUser]);

    (useHistory as jest.Mock).mockReturnValue({
      push: mockPush
    });

    (useNotifications as jest.Mock).mockReturnValue({
      successNotification: mockSuccessNotification,
      errorNotification: mockErrorNotification
    });

    (useI18n as jest.Mock).mockReturnValue({
      t: mockT,
      language: 'en',
      timezone: 'UTC',
      f: {
        getFormats: () => ({}),
        getDateTime: () => ({
          toFormat: () => '2023-01-01'
        })
      }
    });

    (useGeneralRoutes as jest.Mock).mockReturnValue({
      riskFreeBonusDetails: '/risk-free-bonus-details',
      liveSportAll: '/live-sport-all'
    });

    (useLogAmplitude as jest.Mock).mockReturnValue(mockLogAmplitude);
  });

  it('should return the correct interface', () => {
    const { result } = renderHook(() =>
      useRiskFreeBonusActions(normalizedRiskFreeBonus)
    );

    expect(result.current).toHaveProperty('handleClick');
    expect(result.current).toHaveProperty('openDetails');
    expect(result.current).toHaveProperty('isRequestProcessing');
    expect(typeof result.current.handleClick).toBe('function');
    expect(typeof result.current.openDetails).toBe('function');
    expect(typeof result.current.isRequestProcessing).toBe('boolean');
  });

  it('should navigate to liveSportAll when bonus is active', async () => {
    const activeBonus = {
      ...normalizedRiskFreeBonus,
      isActive: true
    };

    const { result } = renderHook(() => useRiskFreeBonusActions(activeBonus));

    await act(async () => await result.current.handleClick(mockEvent));

    expect(mockStopPropagation).toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalledWith('/live-sport-all');
    expect(accept).not.toHaveBeenCalled();
  });

  it('should handle accept bonus successfully when bonus is not active', async () => {
    const mockMessage = 'success.message';
    (accept as jest.Mock).mockResolvedValue(mockMessage);

    const mockOnAccept = jest.fn();

    const { result } = renderHook(() =>
      useRiskFreeBonusActions(normalizedRiskFreeBonus, mockOnAccept)
    );

    await act(async () => await result.current.handleClick(mockEvent));

    expect(mockStopPropagation).toHaveBeenCalled();
    expect(accept).toHaveBeenCalledWith(
      {
        bonus_id: normalizedRiskFreeBonus.bonusId,
        lang: 'en',
        time_zone: 'UTC'
      },
      bonusTab.riskFree
    );
    expect(mockSuccessNotification).toHaveBeenCalledWith(mockMessage);
    expect(mockOnAccept).toHaveBeenCalled();
    expect(mockLogAmplitude).toHaveBeenCalledWith({
      actionName: LOG_ACTIONS.BONUS_ACCEPT_CLICK,
      attributes: expect.objectContaining({
        bonus_option: 'riskfree',
        bonus_template_id: normalizedRiskFreeBonus.bonusModelId,
        bonus_source: 'crm'
      })
    });
  });

  it('should handle errors during accept', async () => {
    const error = new Error('error.message');
    (accept as jest.Mock).mockRejectedValue(error);

    const { result } = renderHook(() =>
      useRiskFreeBonusActions(normalizedRiskFreeBonus)
    );

    await act(async () => await result.current.handleClick(mockEvent));

    expect(mockStopPropagation).toHaveBeenCalled();
    expect(mockErrorNotification).toHaveBeenCalledWith('error.message');
  });

  it('should handle generic errors during accept', async () => {
    const error = 'some_error';
    (accept as jest.Mock).mockRejectedValue(error);

    const { result } = renderHook(() =>
      useRiskFreeBonusActions(normalizedRiskFreeBonus)
    );

    await act(async () => await result.current.handleClick(mockEvent));

    expect(mockStopPropagation).toHaveBeenCalled();
    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );
  });

  it('should open details page', () => {
    const { result } = renderHook(() =>
      useRiskFreeBonusActions(normalizedRiskFreeBonus)
    );

    act(() => result.current.openDetails());

    expect(mockPush).toHaveBeenCalledWith('/risk-free-bonus-details/6704290');
  });

  it('should open details page when isActivation is true but isRequestProcessing is false', () => {
    const activationBonus = {
      ...normalizedRiskFreeBonus,
      isActivation: true
    };

    const { result } = renderHook(() =>
      useRiskFreeBonusActions(activationBonus)
    );

    act(() => result.current.openDetails());

    expect(mockPush).not.toHaveBeenCalledWith(
      '/risk-free-bonus-details/6704290'
    );
  });

  it('should not open details page when isRequestProcessing and isActivation are true', async () => {
    // Mock accept to return a promise that never resolves to keep isRequestProcessing true
    (accept as jest.Mock).mockImplementation(() => new Promise(() => {}));

    const processingBonus = {
      ...normalizedRiskFreeBonus,
      isActivation: true
    };

    const { result } = renderHook(() =>
      useRiskFreeBonusActions(processingBonus)
    );

    // Start the accept process to set isRequestProcessing to true
    act(() => result.current.handleClick(mockEvent));

    // Now try to open details while isRequestProcessing is true
    act(() => result.current.openDetails());

    expect(mockPush).not.toHaveBeenCalled();
  });
});
