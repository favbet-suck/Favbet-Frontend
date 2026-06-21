export type SecondMenuItemType = {
  action: string;
  image: string;
  title: string;
};

export type LeftMenuItemType = {
  action: string;
  highlightOnPages: string[];
  image: string;
  imageDark: string;
  title: string;
  imageActive?: string;
  bottomIcon?: string;
  secondMenuItems?: SecondMenuItemType[];
};
