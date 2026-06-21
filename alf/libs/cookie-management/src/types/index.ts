export type CookieManagementType = 'necessary' | 'functional' | 'analytical';

export type CookieManagementState = {
  cookieManagementType: CookieManagementType | null;
  prevCookieManagementType: CookieManagementType | null;
  showCookieManagementOnCookieDeclarationPage: boolean;
  customizeCookie: boolean;
};

export type CookieManagementStore = CookieManagementState & {
  setCookieManagementType: (type: CookieManagementType) => void;
  updateCookieManagementType: (type: CookieManagementType) => void;
  setShowCookieManagementOnCookieDeclarationPage: (show: boolean) => void;
  setCustomizeCookie: (customize: boolean) => void;
};

export type Cookie = {
  name: string;
  title: string;
  description: string;
};

export type CookieTypeConfig = {
  type: CookieManagementType;
  title: string;
  description: string;
  cookies: Cookie[];
  optionalCookiesList?: string[];
  optionalMatchCookiesList?: string[];
};

export type CookieTypes = {
  [key in CookieManagementType]?: CookieTypeConfig;
};
