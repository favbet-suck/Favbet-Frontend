import { IframeControlsCallbacks } from '../../types';
import {
  STAKE_LOGIC_EVENTS,
  stakelogicRlxLauncherControl
} from '../stakelogicRlxLauncherControl';

describe('stakelogicRlxLauncherControl', () => {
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

  it('calls onExitHandler when event.data.type equals STAKE_LOGIC_EVENTS.EXIT', () => {
    const event = {
      data: { type: STAKE_LOGIC_EVENTS.EXIT }
    } as MessageEvent;

    stakelogicRlxLauncherControl(event, callbacks);

    expect(mockOnExitHandler).toHaveBeenCalledTimes(1);
  });

  it('does not call onExitHandler when event.data.type does not match STAKE_LOGIC_EVENTS.EXIT', () => {
    const event = {
      data: { type: 'OTHER_TYPE' }
    } as MessageEvent;

    stakelogicRlxLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });

  it('does not call onExitHandler when event.data is missing', () => {
    const event = {} as MessageEvent;

    stakelogicRlxLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });

  it('does not call onExitHandler when event.data exists but type is undefined', () => {
    const event = {
      data: {}
    } as MessageEvent;

    stakelogicRlxLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });
});
