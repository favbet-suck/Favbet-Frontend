import { IframeControlsCallbacks } from '../../types';
import {
  BOOMING_EVENTS,
  boomingLauncherControl
} from '../boomingLauncherControl';

describe('boomingLauncherControl', () => {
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

  it('calls onExitHandler when data equals BOOMING_EVENTS.CLOSE', () => {
    const event = {
      data: BOOMING_EVENTS.CLOSE
    } as MessageEvent;

    boomingLauncherControl(event, callbacks);

    expect(mockOnExitHandler).toHaveBeenCalledTimes(1);
  });

  it('does not call onExitHandler when data does not match BOOMING_EVENTS.CLOSE', () => {
    const event = {
      data: 'OTHER_EVENT'
    } as MessageEvent;

    boomingLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });

  it('does not call onExitHandler when data is missing', () => {
    const event = {} as MessageEvent;

    boomingLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });
});
