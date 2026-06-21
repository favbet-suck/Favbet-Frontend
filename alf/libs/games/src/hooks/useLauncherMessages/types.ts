export type OnRedirectAfterLoginFunctionType = (
  serviceUrl: string,
  arg2?: { isReplace?: boolean }
) => void;
export interface IframeControlsCallbacks {
  onExitHandler?: () => void;
  setHeightHandler?: (value: string | number) => void;
  onLaunchHandler?: () => void;
  onReloadHandler?: () => void;
  onBackToLobby?: () => void;
  onRedirectAfterLogin?: OnRedirectAfterLoginFunctionType;
}
