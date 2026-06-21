import { IframeControlsCallbacks } from '../../types';
import {
  ENDORPHINA_COMMANDS,
  endorphinaLauncherControl
} from '../endorphinaLauncherControl';

describe('endorphinaLauncherControl', () => {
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

  it('calls onExitHandler when data is a string and equals EXIT', () => {
    const event = { data: ENDORPHINA_COMMANDS.EXIT } as MessageEvent;

    endorphinaLauncherControl(event, callbacks);

    expect(mockOnExitHandler).toHaveBeenCalledTimes(1);
  });

  it('calls onExitHandler when data is a string and equals DEMO_EXIT', () => {
    const event = { data: ENDORPHINA_COMMANDS.DEMO_EXIT } as MessageEvent;

    endorphinaLauncherControl(event, callbacks);

    expect(mockOnExitHandler).toHaveBeenCalledTimes(1);
  });

  it('calls onExitHandler when data is a string and equals CLOSE_FRAME', () => {
    const event = { data: ENDORPHINA_COMMANDS.CLOSE_FRAME } as MessageEvent;

    endorphinaLauncherControl(event, callbacks);

    expect(mockOnExitHandler).toHaveBeenCalledTimes(1);
  });

  it('calls onExitHandler when data is an array and first element equals EXIT', () => {
    const event = { data: [ENDORPHINA_COMMANDS.EXIT] } as MessageEvent;

    endorphinaLauncherControl(event, callbacks);

    expect(mockOnExitHandler).toHaveBeenCalledTimes(1);
  });

  it('calls onExitHandler when data is an array and first element equals DEMO_EXIT', () => {
    const event = { data: [ENDORPHINA_COMMANDS.DEMO_EXIT] } as MessageEvent;

    endorphinaLauncherControl(event, callbacks);

    expect(mockOnExitHandler).toHaveBeenCalledTimes(1);
  });

  it('does not call onExitHandler when data is a string but does not match any command', () => {
    const event = { data: 'OTHER_COMMAND' } as MessageEvent;

    endorphinaLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });

  it('does not call onExitHandler when data is an array but first element does not match any command', () => {
    const event = { data: ['OTHER_COMMAND'] } as MessageEvent;

    endorphinaLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });

  it('does not call onExitHandler when data is missing', () => {
    const event = {} as MessageEvent;

    endorphinaLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });
});
