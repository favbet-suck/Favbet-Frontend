import { isString } from 'lodash-es';
import { IframeControlsCallbacks } from '../types';

export const ENDORPHINA_COMMANDS = {
  EXIT: 'casinoGameClosed',
  DEMO_EXIT: 'closeInnerFrame',
  CLOSE_FRAME: 'closeFrame'
};

export const endorphinaLauncherControl = (
  event: MessageEvent,
  callbacks: IframeControlsCallbacks
) => {
  const { onExitHandler } = callbacks;
  const { data } = event;
  if (
    data &&
    ((isString(data) &&
      (data === ENDORPHINA_COMMANDS.EXIT ||
        data === ENDORPHINA_COMMANDS.DEMO_EXIT ||
        data === ENDORPHINA_COMMANDS.CLOSE_FRAME)) ||
      (Array.isArray(data) &&
        (data[0] === ENDORPHINA_COMMANDS.EXIT ||
          data[0] === ENDORPHINA_COMMANDS.DEMO_EXIT)))
  ) {
    onExitHandler?.();
  }
};
