export type BetRadarPlayerProps = {
  streamUrl: string;
  autoplay?: boolean;
  mute?: boolean;
  allowFullScreen?: boolean;
  className?: string;
  setError: (err: unknown) => void;
  trackBroadcast?: () => void;
};

// https://docs.betradar.com/display/BD/AudioVisual+Video+Player
export type BetRadarPlayerConfig = {
  id: string;
  allowFullScreen?: boolean;
  autoplay?: boolean;
  enableUI?: boolean;
  loglevel?: number; // 0 - off, 1 - errors, 2 - errors+warnings, 3 - all
  maxBitrate?: number;
  mute?: boolean;
  volume?: number;
  enableCmaf?: boolean;
  trackLiveEdge?: boolean;
};

export type AvvPlayer = {
  on: (eventName: string, cb: (err: unknown) => void) => void;
  once: (eventName: string, cb: (err: unknown) => void) => void;
  remove: () => void;
};

/*
Also, info from SportRadar:
Here is the config sample related to the skin and skin parameters. If you need more, let us know.

{
  skin: {
  'theme': '0',
    customLayout: {
    'controlsLeft': [
      'settings/1'
    ],
      'controlsRight': [
      'rewind/1',
      'fastforward/1'
    },
    colors: {
      'background': '#000000',
      'icon-button-primary': '#FFFFFF',
      'icon-button-hover': '#f50075',
      'label': '#FFFFFF',
      'label-active': '#FFFFFF',
      'toggle-button-primary': '#FFFFFF',
      'toggle-button-active': '#f50075',
      'toggle-button-text': '#000000',
      'toggle-button-text-active': '#FFFFFF',
      'slider': '#f50075',
      'slider-seekbar-buffer': '#FFFFFF',
      'slider-background': '#444444'
    }
  }
};
*/

export type LoadResourceAttributes = {
  id: string;
  tagName?: string;
} & {
  [key: string]: string;
};
