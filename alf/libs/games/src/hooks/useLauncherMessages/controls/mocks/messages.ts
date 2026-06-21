import { EGT_COMMANDS } from '../egtLauncherControl';
import { ORYX_EVENTS } from '../oryxLauncherControl';

export const egtMessages = {
  [EGT_COMMANDS.LAUNCH]: {
    data: { command: EGT_COMMANDS.LAUNCH, gin: '533' }
  },
  [EGT_COMMANDS.EXIT]: { data: { command: EGT_COMMANDS.EXIT, gin: '533' } },
  [EGT_COMMANDS.RELOAD]: { data: { command: EGT_COMMANDS.RELOAD, gin: '533' } }
};

export const oryxMessages = {
  [ORYX_EVENTS.LOAD_START]: {
    data: { wpgaction: ORYX_EVENTS.LOAD_START }
  },
  [ORYX_EVENTS.CLOSE]: { data: { wpgaction: ORYX_EVENTS.CLOSE } }
};

export const height = 1760;
export const gameFieldHeight = 937;
export const tvBetHeight = 1540;
export const actionValue = '3067px';

export const heightResizeMessages = {
  height: {
    data: `{"data":{"height":${height}},"type":"new_resize"}`
  },
  game_field_height: {
    data: `{"game_field_height":${gameFieldHeight}}`
  },
  tvbet_height: {
    data: {
      tvbet_height: tvBetHeight
    }
  },
  'game.resize.height': {
    data: {
      action: 'game.resize.height',
      value: actionValue
    }
  }
};
