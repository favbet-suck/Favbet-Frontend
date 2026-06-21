export type FooterMenuLinkItem = {
  title: string;
  link: string;
  isTargetBlank?: boolean;
};

export type FooterMenuSection = {
  id?: string;
  link?: string;
  title: string;
  items: FooterMenuLinkItem[];
};

export type FooterMenuConfig = {
  items?: FooterMenuSection[];
};

export type Components = Record<
  string,
  {
    type?: string;
    config?: unknown; // config can be different for any component type
  }
>;

export type SiteSettingsContextProps = {
  components?: Components;
  componentsMobile?: Components;
};

export type CollapsibleMenuClassNames = {
  containerClass?: string;
  itemClass?: string;
  titleClass?: string;
  linkClass?: string;
  menuClass?: string;
  linkCustomClass?: string;
};

export type FooterMenuClassNames = {
  containerClass?: string;
  itemClass?: string;
  linkClass?: string;
  activeLinkClass?: string;
  collapsibleMenuClassNames?: CollapsibleMenuClassNames;
};

export type FooterMenuProps = {
  id: string;
  classNames?: FooterMenuClassNames;
  isCustomFooter?: boolean;
  displayMoreIcon?: string;
  displayLessIcon?: string;
  collapsibleIconSize?: 'xs' | 's' | 'm' | 'l' | 'xl';
};

export type ItemLinkProps = {
  link?: string;
  title?: string;
  className?: string;
  activeClassName?: string;
};

export type CollapsibleMenuProps = {
  title: string;
  items: FooterMenuLinkItem[];
  classNames?: CollapsibleMenuClassNames;
  displayMoreIcon?: string;
  displayLessIcon?: string;
  collapsibleIconSize?: 'xs' | 's' | 'm' | 'l' | 'xl';
  'data-role'?: string;
  analyticAction?: string;
  entryPoint?: string;
  TitleComponent?: React.ComponentType<ItemLinkProps> | null;
  isCollapsible?: boolean;
};

export type SubMenuProps = Omit<CollapsibleMenuProps, 'items'> & {
  link?: string;
  items: FooterMenuLinkItem[];
  isCollapsible: boolean;
};
