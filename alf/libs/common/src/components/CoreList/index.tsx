import { ComponentType, ReactNode } from 'react';
import { List } from '@alf/uikit';
import { addSlashToPathEnd } from '@namespace/helpers';
import { LocalizedNavLink, useLocation } from '@namespace/i18n';

type Item = {
  id: string | number;
  link: string;
  title: string;
  Icon?: ReactNode;
  count?: number;
  isPinned?: boolean;
  tag?: string;
  tagColor?: string;
  logoUrl?: string;
};

export const CoreList = ({
  items = [],
  isPartialLinkMatch = false,
  isShowPinned,
  classNames,
  onClick,
  ...props
}: {
  items: Item[];
  onClick: () => void;
  classNames?: Record<string, string>;
  isPartialLinkMatch?: boolean;
  isShowPinned?: boolean;
}) => {
  const { pathname } = useLocation();

  const isActiveDefault = (link: string) => {
    return isPartialLinkMatch
      ? pathname.includes(link)
      : pathname === addSlashToPathEnd(link);
  };

  return (
    <List
      classNames={classNames}
      items={items}
      isShowPinned={isShowPinned}
      LocalizedNavLink={
        // need to refactor LocalizedNavLink to react v.19 without forwardRef
        LocalizedNavLink as ComponentType<{
          to: string;
          onClick?: () => void;
          className?: string;
          children: ReactNode;
        }>
      }
      isActive={isActiveDefault}
      onClick={onClick}
      data-role="burger-menu-list"
      {...props}
    />
  );
};
