import { RefObject } from 'react';
import { IframeControlsCallbacks } from '../../types';
import {
  actionValue,
  gameFieldHeight,
  height,
  heightResizeMessages,
  tvBetHeight
} from '../mocks';
import { resizeControl } from '../resizeControl';

describe('games/hooks/useLauncherMessages/resizeControl', () => {
  const callbacks: IframeControlsCallbacks = {
    onExitHandler: jest.fn(),
    setHeightHandler: jest.fn(),
    onLaunchHandler: jest.fn(),
    onReloadHandler: jest.fn(),
    onBackToLobby: jest.fn()
  };

  const createFrameRef = (): RefObject<HTMLIFrameElement> => {
    const iframe = document.createElement('iframe');
    document.body.appendChild(iframe);

    jest.spyOn(iframe, 'getBoundingClientRect').mockReturnValue({
      x: 10,
      y: 20,
      width: 300,
      height: 200,
      top: 20,
      left: 10,
      right: 310,
      bottom: 220,
      toJSON: () => ({})
    } as DOMRect);

    Object.defineProperty(iframe, 'offsetHeight', {
      value: 480,
      configurable: true
    });

    return { current: iframe } as RefObject<HTMLIFrameElement>;
  };

  const createEvent = (data: unknown, withSource = true): MessageEvent => {
    const source = withSource
      ? ({
          postMessage: jest.fn()
        } as unknown as WindowProxy)
      : (undefined as unknown as WindowProxy);

    return {
      data,
      source
    } as MessageEvent;
  };

  const renderResizeControl = (
    event: MessageEvent,
    frame?: RefObject<HTMLIFrameElement>
  ) => resizeControl(event, callbacks, frame);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('sets height from messageData.height', () => {
    renderResizeControl(heightResizeMessages.height as MessageEvent);
    expect(callbacks.setHeightHandler).toHaveBeenCalledWith(height);
  });

  it('sets height from game_field_height', () => {
    renderResizeControl(heightResizeMessages.game_field_height as MessageEvent);
    expect(callbacks.setHeightHandler).toHaveBeenLastCalledWith(
      gameFieldHeight
    );
  });

  it('sets height from tvbet_height', () => {
    renderResizeControl(heightResizeMessages.tvbet_height as MessageEvent);
    expect(callbacks.setHeightHandler).toHaveBeenLastCalledWith(tvBetHeight);
  });

  it('sets height from action "game.resize.height" + value', () => {
    renderResizeControl(
      heightResizeMessages['game.resize.height'] as MessageEvent
    );
    expect(callbacks.setHeightHandler).toHaveBeenLastCalledWith(actionValue);
  });

  it('posts client rect when action is "game.get.clientrect" and frame.current exists', () => {
    const frame = createFrameRef();
    const event = createEvent({ action: 'game.get.clientrect' });

    renderResizeControl(event, frame);

    const postMessage = event.source!.postMessage as jest.Mock;
    expect(postMessage).toHaveBeenCalledTimes(1);
    const [payload, options] = postMessage.mock.calls[0];

    expect(payload).toEqual({
      action: 'game.clientrect',
      value: frame.current!.getBoundingClientRect()
    });
    expect(options).toEqual({ targetOrigin: '*' });
    expect(callbacks.setHeightHandler).not.toHaveBeenCalled();
  });

  it('posts client height when action is "game.get.clientheight" and frame.current exists', () => {
    const frame = createFrameRef();
    const event = createEvent({ action: 'game.get.clientheight' });

    renderResizeControl(event, frame);

    const postMessage = event.source!.postMessage as jest.Mock;
    expect(postMessage).toHaveBeenCalledTimes(1);
    const [payload, options] = postMessage.mock.calls[0];

    expect(payload).toEqual({
      action: 'game.clientheight',
      value: frame.current!.offsetHeight
    });
    expect(options).toEqual({ targetOrigin: '*' });
    expect(callbacks.setHeightHandler).not.toHaveBeenCalled();
  });

  it('posts window.innerHeight when action is "game.get.innerheight"', () => {
    const event = createEvent({ action: 'game.get.innerheight' });

    renderResizeControl(event);

    const postMessage = event.source!.postMessage as jest.Mock;
    expect(postMessage).toHaveBeenCalledTimes(1);
    const [payload, options] = postMessage.mock.calls[0];

    expect(payload).toEqual({
      action: 'game.innerheight',
      value: window.innerHeight
    });
    expect(options).toEqual({ targetOrigin: '*' });
    expect(callbacks.setHeightHandler).not.toHaveBeenCalled();
  });

  it('does not post when action requires frame but frame.current is missing', () => {
    const event1 = createEvent({ action: 'game.get.clientrect' });
    const event2 = createEvent({ action: 'game.get.clientheight' });

    renderResizeControl(event1);
    renderResizeControl(event2);

    expect(callbacks.setHeightHandler).not.toHaveBeenCalled();
    expect(event1.source!.postMessage).not.toHaveBeenCalled();
    expect(event2.source!.postMessage).not.toHaveBeenCalled();
  });

  // Edge case: missing event.source -> safe no throw and no postMessage
  it('does not throw and does not post when event.source is missing (clientrect)', () => {
    const frame = createFrameRef();
    const event = createEvent(
      { action: 'game.get.clientrect' },
      /* withSource */ false
    );

    expect(() => renderResizeControl(event, frame)).not.toThrow();
    expect(event.source?.postMessage).toBeUndefined();
  });

  // Priority order: game_field_height takes precedence over messageData.height
  it('uses priority: game_field_height > tvbet_height > messageData.height > action value', () => {
    const event = createEvent({
      game_field_height: 999,
      tvbet_height: 777,
      data: { height: 555 },
      action: 'game.resize.height',
      value: 444
    });

    renderResizeControl(event);

    expect(callbacks.setHeightHandler).toHaveBeenCalledTimes(1);
    expect(callbacks.setHeightHandler).toHaveBeenCalledWith(999);
  });

  // Default no-op: no relevant keys -> should not call setHeightHandler nor postMessage
  it('no-op when payload has no known fields', () => {
    const event = createEvent({ data: { foo: 'bar' } });

    renderResizeControl(event);

    expect(callbacks.setHeightHandler).not.toHaveBeenCalled();
    expect(event.source!.postMessage).not.toHaveBeenCalled();
  });
});
