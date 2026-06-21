import { IframeControlsCallbacks } from '../../types';
import { playtechLauncherControl } from '../playtechLauncherControl';

jest.mock('../../utils', () => ({
  parseEventData: jest.fn((data) => data)
}));

describe('playtechLauncherControl', () => {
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

  const createEvent = (overrides: Partial<MessageEvent> = {}): MessageEvent => {
    return {
      data: {},
      source: {
        postMessage: jest.fn()
      } as unknown as WindowProxy,
      ...overrides
    } as MessageEvent;
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Responds to the handshake request with the correct message (features, version, and type)', () => {
    const event = createEvent({
      data: { _type: 'ucip.basic.g2wInitializationRequest' }
    });

    playtechLauncherControl(event, callbacks);

    expect(event.source?.postMessage).toHaveBeenCalledTimes(1);

    const [msg, options] = (event.source!.postMessage as jest.Mock).mock
      .calls[0];

    const parsed = JSON.parse(msg);
    expect(parsed).toEqual({
      _type: 'ucip.basic.w2gInitializationResponse',
      features: ['closegame'],
      version: '1.0.7'
    });

    expect(options).toEqual({ targetOrigin: '*' });

    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });

  it('calls onExitHandler on closeGameReq', () => {
    const event = createEvent({
      data: { _type: 'ucip.basic.g2wCloseGameFrameCommand' }
    });

    playtechLauncherControl(event, callbacks);

    expect(mockOnExitHandler).toHaveBeenCalledTimes(1);
    expect(event.source?.postMessage).not.toHaveBeenCalled();
  });

  it('does nothing for unknown _type', () => {
    const event = createEvent({
      data: { _type: 'some.other.event' }
    });

    playtechLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
    expect(event.source?.postMessage).not.toHaveBeenCalled();
  });

  it('Does not throw an error when event.source is missing (handshake request)', () => {
    const event = createEvent({
      data: { _type: 'ucip.basic.g2wInitializationRequest' },
      source: undefined as unknown as WindowProxy
    });

    playtechLauncherControl(event, callbacks);

    expect(mockOnExitHandler).not.toHaveBeenCalled();
  });
});
