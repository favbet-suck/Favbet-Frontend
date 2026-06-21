interface ICategoryItem {
  label: string;
  id: string;
  logo?: string;
  logoActive?: string;
  isActive: boolean;
}
export interface IDesktopItemSlideProps {
  logo?: string;
  logoActive?: string;
  isActive?: boolean;
  label: string;
  onClick?: () => void;
  id: string;
}

export interface ICategoriesSliderProps {
  onChange: (val: string) => void;
  items: ICategoryItem[];
  defaultItemLogo?: string;
  defaultItemLogoActive?: string;
  className?: string;
  'data-role': string;
}
