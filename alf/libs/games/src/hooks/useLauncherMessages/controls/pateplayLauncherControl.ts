import { IframeControlsCallbacks } from '../types';

export const PATEPLAY_EVENTS = {
  EXIT: 'exit',
  RELOAD: 'reload'
};

export const pateplayLauncherControl = (
  event: MessageEvent,
  callbacks: IframeControlsCallbacks
) => {
  const { onExitHandler, onReloadHandler } = callbacks;

  if (event.data) {
    if (event.data.event === PATEPLAY_EVENTS.EXIT) {
      onExitHandler?.();
    } else if (event.data.event === PATEPLAY_EVENTS.RELOAD) {
      onReloadHandler?.();
    }
  }
};
