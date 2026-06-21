type Tab = {
  link: string;
};

const isVerificationTab = ({ link }: Tab): boolean =>
  link === '/personal-office/profile/verification';

export const makeOmitVerificationTab =
  ({ isVerified }: { isVerified: boolean }) =>
  (tab: Tab): boolean =>
    isVerified && isVerificationTab(tab);
