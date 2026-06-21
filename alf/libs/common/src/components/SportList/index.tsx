import { ComponentType, type ReactElement, ReactNode, useMemo } from 'react';
import { List } from '@alf/uikit';
import { addSlashToPathEnd } from '@namespace/helpers';
import { LocalizedNavLink, useLocation } from '@namespace/i18n';
import { SportIcon, SportIconId } from '@namespace/icons2';

export type SportListItem = {
  id: SportIconId;
  title: string;
  name: string;
  link: string;
  count?: number;
  isPinned?: boolean;
};

export type SportListProps = {
  items?: SportListItem[];
  isPartialLinkMatch?: boolean;
  isShowPinned?: boolean;
  classNames?: Record<string, string>;
  isActive?: (link: string) => boolean;
  onClick?: () => void;
} & Record<string, unknown>;

type SportListNavLinkProps = {
  to: string;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
};

const SportListLink: ComponentType<SportListNavLinkProps> = (props) => (
  <LocalizedNavLink {...props} />
);

export const SportList = ({
  items = [],
  isPartialLinkMatch = false,
  isShowPinned,
  classNames,
  isActive,
  onClick,
  ...props
}: SportListProps): ReactElement => {
  const { pathname } = useLocation();

  const isActiveDefault = (link: string) => {
    return isPartialLinkMatch
      ? pathname.includes(link)
      : pathname === addSlashToPathEnd(link);
  };

  const itemsWithIcons = useMemo(() => {
    return items.map((item) => ({
      ...item,
      Icon: <SportIcon sportId={item.id} size="s" />
    }));
  }, [items]);

  return (
    <List
      classNames={classNames}
      items={itemsWithIcons}
      isShowPinned={isShowPinned}
      LocalizedNavLink={SportListLink}
      isActive={isActive || isActiveDefault}
      onClick={onClick}
      data-role="sports-menu-list"
      {...props}
    />
  );
};
