import { TFunction } from '@namespace/i18n';

export type Location = {
  pathname: string;
  hash?: string;
};

export type RawMenuItem = {
  title: string;
  link: string;
  children?: RawMenuItem[];
  [key: string]: unknown;
};

export type FormattedMenuItem = {
  iKey: string;
  title: string;
  items: FormattedMenuItem[];
  isActive: boolean;
  isExpanded: boolean;
  link: string;
  [key: string]: unknown;
};

const formatItems = (
  children: RawMenuItem[] = [],
  location: Location,
  t: TFunction,
  iKey: string = 'i',
  isExpandedByDefault: boolean
): FormattedMenuItem[] =>
  children.map(({ title, link, children: subChildren, ...rest }, i: number) => {
    const key: string = `${iKey}-${i}`;
    const items: FormattedMenuItem[] = formatItems(
      subChildren || [],
      location,
      t,
      key,
      isExpandedByDefault
    );
    const { pathname, hash = '' } = location;
    const isActive: boolean =
      link === `${pathname}${hash}` ||
      link === `${pathname.replace(/\/$/, '')}${hash}`;
    const isExpanded: boolean = isExpandedByDefault
      ? true
      : items.some(
          ({ isActive: isItemActive, isExpanded: isItemExpanded }) =>
            isItemActive || isItemExpanded
        );
    const formattedItem: FormattedMenuItem = {
      iKey: key,
      title: t(title),
      items,
      isActive,
      isExpanded,
      link,
      ...rest
    };
    return formattedItem;
  });

export default formatItems;
