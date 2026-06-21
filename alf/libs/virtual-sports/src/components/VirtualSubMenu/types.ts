export interface IVirtualSubMenu {
  id: string;
  title: string;
  link: string;
  userSegments?: string[];
}

export interface IVirtualSportsMenuItemParams {
  providerId: string;
  categoryId: string;
  link: string;
}

export interface IVirtualSportsSubMenuItem {
  id: string;
  title: string;
  link: string;
  onClick?: () => void;
  userSegments?: string[];
}
