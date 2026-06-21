export type MobilePopupMenuItem = {
  action: string;
  highlightOnPages: string[];
  image: string;
  imageDark: string;
  title: string;
  tagId: string;
  userSegments?: string[];
  imageActive?: string;
};

export type TopMenuItemType = {
  action: string;
  image: string;
  title: string;
};

export type MobilePopupConfig = {
  popupMenuItemImage: string;
  popupMenuItemImageActive: string;
  popupMenuItemTitle: string;
  menuItems: MobilePopupMenuItem[];
};
