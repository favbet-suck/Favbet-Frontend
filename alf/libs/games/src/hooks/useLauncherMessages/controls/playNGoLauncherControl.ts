import { IframeControlsCallbacks } from '../types';

export const PLAY_N_GO_EVENTS = {
  BACK_TO_LOBBY: 'backToLobby',
  LOGOUT: 'logout'
};

export const playNGoLauncherControl = (
  event: MessageEvent,
  callbacks: IframeControlsCallbacks
) => {
  if (!event?.data?.event) {
    return;
  }
  switch (event.data.event) {
    case PLAY_N_GO_EVENTS.BACK_TO_LOBBY:
      callbacks.onBackToLobby?.();
      break;
    case PLAY_N_GO_EVENTS.LOGOUT:
      callbacks.onBackToLobby?.();
      break;
    default:
      break;
  }
};
