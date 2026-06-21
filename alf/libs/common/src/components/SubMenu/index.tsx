import {
  ComponentType,
  PropsWithChildren,
  type ReactElement,
  ReactNode
} from 'react';
import { SubMenu as SubMenuUiKit } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { getRootPath } from '@namespace/helpers';
import { LocalizedNavLink, useLocation } from '@namespace/i18n';

type SubMenuItem = {
  id: string | number;
  link: string;
  title: string;
  logoUrl?: string;
  tag?: string;
  tagColor?: string;
};

type SubMenuNavLinkProps = PropsWithChildren<{
  to: string;
  className?: string;
  activeClassName?: string;
  isActive: () => boolean;
}>;

type SubMenuProps = {
  containerDataRole?: string;
  mainMenuItems: SubMenuItem[];
  SecondaryItems?: ReactNode | null;
  isActive?: (link: string) => boolean;
};

const SubMenuLink: ComponentType<SubMenuNavLinkProps> = (props) => (
  <LocalizedNavLink {...props} />
);

export const SubMenu = ({
  containerDataRole,
  mainMenuItems = [],
  SecondaryItems = null,
  isActive
}: SubMenuProps): ReactElement => {
  const { isDesktop } = useDeviceStore();
  const { pathname } = useLocation();

  const isActiveDefault = (link: string) => {
    const rootPath = getRootPath(pathname);
    const urlRoot = getRootPath(link);

    return urlRoot === rootPath;
  };

  return (
    <SubMenuUiKit
      containerDataRole={containerDataRole}
      mainMenuItems={mainMenuItems}
      SecondaryItems={SecondaryItems}
      isActive={isActive || isActiveDefault}
      NavLink={SubMenuLink}
      isDesktop={isDesktop}
      dataRolePrefix="sub-menu-item"
    />
  );
};
