interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

declare global {
  interface Window {
    nativeApp?: {
      postMessage: (message: string, targetOrigin?: string) => void;
    };
    deferredPrompt?: BeforeInstallPromptEvent;
    pwaCallback: () => void;
  }
}

export { BeforeInstallPromptEvent };
