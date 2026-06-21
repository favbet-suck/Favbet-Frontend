export interface IProviderImageProps {
  providerName: string;
  providerLogo?: string;
  providerColoredLogo?: string;
  classNames?: {
    providerLogoClassName?: string;
    labelClassName?: string;
  };
  visibleByDefault?: boolean;
}
