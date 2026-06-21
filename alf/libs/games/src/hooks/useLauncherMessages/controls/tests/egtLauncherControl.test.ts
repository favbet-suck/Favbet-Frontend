import { IframeControlsCallbacks } from '../../types';
import { EGT_COMMANDS, egtLauncherControl } from '../egtLauncherControl';
import { egtMessages } from '../mocks';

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

const renderLauncherControl = (event: MessageEvent) =>
  egtLauncherControl(event, callbacks);

describe('egtLauncherControl', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should trigger launch handler on launch event', () => {
    renderLauncherControl(egtMessages[EGT_COMMANDS.LAUNCH] as MessageEvent);
    expect(callbacks.onLaunchHandler).toHaveBeenCalledTimes(1);
  });

  it('should trigger reload handler on reload event', () => {
    renderLauncherControl(egtMessages[EGT_COMMANDS.RELOAD] as MessageEvent);
    expect(callbacks.onReloadHandler).toHaveBeenCalledTimes(1);
  });

  it('should trigger exit handler on exit event', () => {
    renderLauncherControl(egtMessages[EGT_COMMANDS.EXIT] as MessageEvent);
    expect(callbacks.onExitHandler).toHaveBeenCalledTimes(1);
  });
});
