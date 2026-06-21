import { useCallback, useMemo, useState } from 'react';
import clsx from 'clsx';
import { useSiteConfig } from '@namespace/cms';
import type { FlagCountryISO } from '@namespace/flags-icons/types';
import { scrollTo } from '@namespace/helpers';
import {
  transformLangToISO,
  useChangeLanguage,
  useI18n
} from '@namespace/i18n';
import { Flag } from '@namespace/icons2';
import {
  type CustomMenuItemComponentProps,
  type CustomNavigationMenuItem,
  type NavigationMenuItem
} from '../../../../../../../../types';
import { DropdownComponent } from '../../../../../DropdownComponent';

import styles from './index.module.css';

const FlagIcon = ({ name }: { name: string }) => {
  return (
    <Flag
      className={styles.flagIcon}
      size="m"
      iso={transformLangToISO(name, false) as FlagCountryISO}
    />
  );
};

export const Language = ({
  item,
  classNames,
  isMenuCollapsed,
  onClick,
  onDropDownHeaderMenuItemClick
}: CustomMenuItemComponentProps<CustomNavigationMenuItem>) => {
  const [setNewLanguage] = useChangeLanguage();
  const { t, language } = useI18n();
  const { languages = [] } = useSiteConfig();
  const selectedLanguage = t(`languages.${language}`);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const languageDropdownItems = useMemo(
    () =>
      languages.map((name: string) => [
        {
          icon: <FlagIcon name={name} />,
          isActive: language === name,
          label: `languages.${name}`,
          id: name,
          type: `language-${name}`
        }
      ]),
    [languages, language]
  );

  const onItemClickHandler = useCallback(
    (innerItem: NavigationMenuItem, e: React.MouseEvent<HTMLElement>) => {
      setNewLanguage(innerItem.id as string);
      scrollTo();
      setIsDropdownOpen(false);
      onClick?.(innerItem, e);
    },
    [setNewLanguage, onClick]
  );

  return (
    <DropdownComponent
      component={{
        ...item,
        id: 'language',
        label: selectedLanguage,
        type: 'dropdown',
        items: languageDropdownItems
      }}
      isDropdownOpen={isDropdownOpen}
      setIsDropdownOpen={setIsDropdownOpen}
      classNames={{
        ...classNames?.dropdown,
        listItem: {
          ...classNames?.dropdown?.listItem,
          icon: {
            ...classNames?.dropdown?.listItem?.icon,
            wrapper: clsx(
              classNames?.dropdown?.listItem?.icon?.wrapper,
              styles.iconWrapper
            )
          }
        }
      }}
      onNavigationItemClick={onItemClickHandler}
      onDropDownHeaderMenuItemClick={onDropDownHeaderMenuItemClick}
      isMenuCollapsed={isMenuCollapsed}
    />
  );
};
