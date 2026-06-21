type NativeAppSmartico = {
  enable: boolean;
  suspendPopups?: boolean;
  suspendInbox?: boolean;
};

export type NativeAppState = {
  isNativeApp: boolean;
  isNativeAppConfigLoaded: boolean;
  nativeAppConfig: {
    headerVisibility: boolean;
    footerVisibility: boolean;
    popupVisibility?: boolean;
    delegateRouting?: boolean;
    pageBackVisibility?: boolean;
    type?: string;
    isIos?: boolean;
    isAndroid?: boolean;
    smartico?: NativeAppSmartico;
  };
  androidLink: string;
  iosLink: string;
  visibleMobileBanner: boolean;
  visiblePWAInstructions: boolean;
};
