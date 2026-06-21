import { IframeControlsCallbacks } from '../types';

export const bingoLauncherControl = (
  event: MessageEvent,
  callbacks: IframeControlsCallbacks
) => {
  if (event?.data?.payload?.redirectAfterLogin) {
    callbacks.onRedirectAfterLogin?.(event.data.payload.redirectAfterLogin, {
      isReplace: true
    });
  }
};
