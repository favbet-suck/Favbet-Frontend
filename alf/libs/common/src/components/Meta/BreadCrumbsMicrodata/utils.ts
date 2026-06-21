export type BreadCrumbsItemType = {
  label: string;
  path: string;
};

export const constructMicrodata = (items: BreadCrumbsItemType[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(({ path, label }, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: label,
    item: path
  }))
});
