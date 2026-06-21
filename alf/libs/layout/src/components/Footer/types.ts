import { ComponentType } from 'react';

export type FooterProps = {
  classNames?: {
    components?: string;
    row?: string;
    recaptchaStyles?: string;
  };
  isCustomFooter?: boolean;
};

export type ComponentRendererProps = {
  id: string;
  config?: Record<string, unknown>;
  isFooter?: boolean;
  isCustomFooter?: boolean;
};

export type CMSComponent = {
  id: string;
  type: string;
  config?: Record<string, unknown>;
  target?: string[];
  category?: string;
  title?: string;
  users?: string[];
};

export type CMSComponents = Record<string, CMSComponent>;

export type FooterAreaSettings = {
  components?: string[][];
};

export type SiteSettingsContextProps = {
  components?: CMSComponents;
  componentsMobile?: CMSComponents;
  footer?: FooterAreaSettings;
  footerMobile?: FooterAreaSettings;
};

export type ComponentsMap = Record<
  string,
  ComponentType<ComponentRendererProps>
>;

export type MenuContentProps = {
  column: string[];
  components: CMSComponents;
  componentsMap: ComponentsMap;
  isCustomFooter: boolean;
};
