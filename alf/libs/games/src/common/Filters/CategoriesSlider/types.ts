import { ICategoryItem } from '../types';

export interface IMobileItemSlideProps {
  logo?: string;
  logoActive?: string;
  isActive?: boolean;
  label: string;
  gap?: number;
  onClick?: () => void;
  id: string;
}

export interface IDesktopItemSlideProps {
  logo?: string;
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
