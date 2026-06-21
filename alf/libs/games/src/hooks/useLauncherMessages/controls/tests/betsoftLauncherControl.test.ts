import { IframeControlsCallbacks } from '../../types';
import {
  BETSOFT_EVENTS,
  betsoftLauncherControl
} from '../betsoftLauncherControl';

describe('betsoftLauncherControl', () => {
  const mockOnExitHandler = jest.fn();
  const mockSetHeightHandler = jest.fn();
  const mockOnLaunchHandler = jest.fn();
  const mockOnReloadHandler = jest.fn();
  const mockOnBackToLobby = jest.fn();

  const callbacks: IframeControlsCallbacks = {
    onExitHandler: mockOnExitHandler,
    setHeightHandler: mockSetHeightHandler,
    onLaunchHandler: mockOnLaunchHandler,
    onReloadHandler: mockOnReloadHandler,
    onBackToLobby: mockOnBackToLobby
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls onExitHandler when exi_fMessageType_str equals BETSOFT_EVENTS.CLOSE', () => {
    const event = {
      data: {
        exi_fMessageType_str: BETSOFT_EVENTS.CLOSE,
        exi_fMessageData_obj: ''
      }
    } as MessageEvent;

    betsoftLauncherControl(event, callbacks);

    expect(mockOnExitHandler).toHaveBeenCalledTimes(1);
  });

  it('calls onExitHandler when exi_fMessageData_obj equals BETSOFT_EVENTS.CLOSE', () => {
    const event = {
      data: {
        exi_fMessageType_str: '',
        exi_fMessageData_obj: BETSOFT_EVENTS.CLOSE
      }
    } as MessageEvent;

    betsoftLauncherControl(event, callbacks);

    expect(mockOnExitHandler).toHaveBeenCalledTimes(1);
  });

  it('does not call onExitHandler when both values do not match BETSOFT_EVENTS.CLOSE', () => {
    const event = {
      data: {
        exi_fMessageType_str: 'OTHER_EVENT',
        exi_fMessageData_obj: 'OTHER_EVENT'
      }
    } as MessageEvent;

    betsoftLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });

  it('does not call onExitHandler when data is missing', () => {
    const event = {} as MessageEvent;

    betsoftLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });
});
