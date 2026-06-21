export type OtherSettingsFooter = {
  secureVerificationImages: string[];
  footerProviderList: {
    providerName: string;
    isLive: boolean;
  }[];
  footerProviderComingSoonList: string[];
  footerPaymentsList: string[];
  reserve: {
    id: string;
    link: string;
    title: string;
  }[];
  footerMenuConfig: {
    config: {
      items: {
        id: string;
        items?: {
          id: string;
          link: string;
          title: string;
        }[];
        link?: string;
        title?: string;
      }[];
    };
  };
};
