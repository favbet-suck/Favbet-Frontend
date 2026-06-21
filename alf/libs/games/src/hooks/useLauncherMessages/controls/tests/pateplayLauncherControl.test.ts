import { IframeControlsCallbacks } from '../../types';
import {
  PATEPLAY_EVENTS,
  pateplayLauncherControl
} from '../pateplayLauncherControl';

describe('pateplayLauncherControl', () => {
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

  it('calls onExitHandler when event.data.event equals PATEPLAY_EVENTS.EXIT', () => {
    const event = {
      data: { event: PATEPLAY_EVENTS.EXIT }
    } as MessageEvent;

    pateplayLauncherControl(event, callbacks);

    expect(mockOnExitHandler).toHaveBeenCalledTimes(1);
    expect(mockOnReloadHandler).not.toHaveBeenCalled();
  });

  it('calls onReloadHandler when event.data.event equals PATEPLAY_EVENTS.RELOAD', () => {
    const event = {
      data: { event: PATEPLAY_EVENTS.RELOAD }
    } as MessageEvent;

    pateplayLauncherControl(event, callbacks);

    expect(mockOnReloadHandler).toHaveBeenCalledTimes(1);
    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });

  it('does not call any handler when event.data.event does not match EXIT or RELOAD', () => {
    const event = {
      data: { event: 'OTHER_EVENT' }
    } as MessageEvent;

    pateplayLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
    expect(mockOnReloadHandler).not.toHaveBeenCalled();
  });

  it('does not call any handler when event.data is missing', () => {
    const event = {} as MessageEvent;

    pateplayLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
    expect(mockOnReloadHandler).not.toHaveBeenCalled();
  });
});
