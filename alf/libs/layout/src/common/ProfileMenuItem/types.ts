export type BottomPopupLangLink = {
  lang: string;
  action: string;
  _id: string;
};

export type BottomPopupItem = {
  title: string;
  action: string;
  image: string;
  imageDark: string;
  userSegments: string[];
  langLinks: BottomPopupLangLink[];
  _id: string;
};

export type ProfileMenuItemItem = BottomPopupItem & {
  wide: boolean;
  bottomPopupItems: BottomPopupItem[];
  countable: boolean;
  counterName: string;
  tagId: string;
  subTitle?: string;
};

export type ProfileMenuItemProps = {
  item: ProfileMenuItemItem;
  onClick: (bottomPopupItems: BottomPopupItem[]) => void;
  classNames?: {
    containerClassName?: string;
  };
  menuType: string;
  'data-role'?: string;
};

export type ItemContentItem = {
  image: string;
  imageDark: string;
  title: string;
  subTitle?: string;
  countable: boolean;
  counterName: string;
  tagId: string;
};

export type ItemContentProps = {
  item: ItemContentItem;
  menuType: string;
  'data-role': string;
};
