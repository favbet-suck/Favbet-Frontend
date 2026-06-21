import { IframeControlsCallbacks } from '../../types';
import {
  PLAY_N_GO_EVENTS,
  playNGoLauncherControl
} from '../playNGoLauncherControl';

describe('playNGoLauncherControl', () => {
  let callbacks: IframeControlsCallbacks;

  beforeEach(() => {
    callbacks = {
      onExitHandler: jest.fn(),
      setHeightHandler: jest.fn(),
      onLaunchHandler: jest.fn(),
      onReloadHandler: jest.fn(),
      onBackToLobby: jest.fn()
    };
  });

  it('should call onBackToLobby when event is BACK_TO_LOBBY', () => {
    const event = {
      data: { event: PLAY_N_GO_EVENTS.BACK_TO_LOBBY }
    } as MessageEvent;

    playNGoLauncherControl(event, callbacks);

    expect(callbacks.onBackToLobby).toHaveBeenCalled();
  });

  it('should call onBackToLobby when event is LOGOUT', () => {
    const event = { data: { event: PLAY_N_GO_EVENTS.LOGOUT } } as MessageEvent;

    playNGoLauncherControl(event, callbacks);

    expect(callbacks.onBackToLobby).toHaveBeenCalled();
  });

  it('should not call any callbacks if event is not recognized', () => {
    const event = { data: { event: 'UNKNOWN_EVENT' } } as MessageEvent;

    playNGoLauncherControl(event, callbacks);

    expect(callbacks.onBackToLobby).not.toHaveBeenCalled();
  });

  it('should do nothing if event.data.event is undefined', () => {
    const event = { data: {} } as MessageEvent;

    playNGoLauncherControl(event, callbacks);

    expect(callbacks.onBackToLobby).not.toHaveBeenCalled();
  });
});
