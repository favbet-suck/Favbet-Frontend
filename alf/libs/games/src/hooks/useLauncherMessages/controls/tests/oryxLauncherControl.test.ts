import { IframeControlsCallbacks } from '../../types';
import { oryxMessages } from '../mocks';
import { ORYX_EVENTS, oryxLauncherControl } from '../oryxLauncherControl';

const callbacks: IframeControlsCallbacks = {
  onExitHandler: jest.fn(),
  setHeightHandler: jest.fn(),
  onLaunchHandler: jest.fn(),
  onReloadHandler: jest.fn(),
  onBackToLobby: jest.fn()
};

const renderLauncherControl = (event: MessageEvent) =>
  oryxLauncherControl(event, callbacks);

describe('oryxLauncherControl', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  it('should trigger launch handler on load start event', () => {
    renderLauncherControl(oryxMessages[ORYX_EVENTS.LOAD_START] as MessageEvent);
    expect(callbacks.onLaunchHandler).toHaveBeenCalledTimes(1);
  });

  it('should trigger exit handler on close event', () => {
    renderLauncherControl(oryxMessages[ORYX_EVENTS.CLOSE] as MessageEvent);
    expect(callbacks.onExitHandler).toHaveBeenCalledTimes(1);
  });
});
