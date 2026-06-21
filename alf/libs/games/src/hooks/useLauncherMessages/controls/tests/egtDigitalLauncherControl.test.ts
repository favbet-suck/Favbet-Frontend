import { IframeControlsCallbacks } from '../../types';
import {
  EGT_DIGITAL_COMMANDS,
  egtDigitalLauncherControl
} from '../egtDigitalLauncherControl';

describe('egtDigitalLauncherControl', () => {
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

  it('calls onExitHandler when event.data.command equals EGT_DIGITAL_COMMANDS.EXIT', () => {
    const event = {
      data: { command: EGT_DIGITAL_COMMANDS.EXIT }
    } as MessageEvent;

    egtDigitalLauncherControl(event, callbacks);

    expect(mockOnExitHandler).toHaveBeenCalledTimes(1);
  });

  it('does not call onExitHandler when event.data.command does not match EGT_DIGITAL_COMMANDS.EXIT', () => {
    const event = {
      data: { command: 'OTHER_COMMAND' }
    } as MessageEvent;

    egtDigitalLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });

  it('does not call onExitHandler when event.data is missing', () => {
    const event = {} as MessageEvent;

    egtDigitalLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });

  it('does not call onExitHandler when event.data exists but command is undefined', () => {
    const event = {
      data: {}
    } as MessageEvent;

    egtDigitalLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });
});
