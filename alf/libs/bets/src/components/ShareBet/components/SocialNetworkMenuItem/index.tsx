import { memo, MouseEvent } from 'react';
import { PersonalOfficeMenuItem } from '@namespace/account';

import style from './index.module.css';

type SocialNetworkMenuItemProps = {
  title: string;
  icon: string;
  isLoading: boolean;
  onSelectLinkToShare: () => void;
};

export const SocialNetworkMenuItem = memo(
  ({
    title,
    icon,
    isLoading,
    onSelectLinkToShare
  }: SocialNetworkMenuItemProps) => {
    const onClick = (e: MouseEvent) => {
      if (!isLoading) {
        e.stopPropagation();
        onSelectLinkToShare();
      }
    };

    return (
      <PersonalOfficeMenuItem
        key={title}
        classNames={{
          menuItemClassName: style.menuItem
        }}
        place="personal-office-menu-item"
        iconName={isLoading ? 'icons/general/state/loader' : icon}
        iconProps={{
          fill: '',
          ...(isLoading && {
            className: style.loader
          })
        }}
        title={title}
        titleOrigin={title}
        onClick={onClick}
        uiMenuItemProps={{
          desktop: {
            iconSize: 's',
            titleSize: 'm',
            countBreed: 'R',
            countSize: 's',
            titleBreed: '',
            iconColor: null
          },
          mobile: {
            iconSize: 'l',
            titleSize: 's',
            countBreed: 'BU',
            countSize: 's',
            titleBreed: '',
            iconColor: null
          }
        }}
        count={null}
        link=""
        isExpanded={false}
      />
    );
  }
);
