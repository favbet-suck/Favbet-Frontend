interface BasicItem {
  title: string;
  subTitle: string;
}

interface IconItem extends BasicItem {
  iconName: string;
}

export const searchItems: BasicItem[] = [
  {
    title: 'Title 1',
    subTitle: 'SubTitle 1'
  },
  {
    title: 'Title 2',
    subTitle: 'SubTitle 2'
  },
  {
    title: 'Title 3',
    subTitle: 'SubTitle 3'
  },
  {
    title: 'Title 4',
    subTitle: 'SubTitle 4'
  },
  {
    title: 'Title 5',
    subTitle: 'SubTitle 5'
  },
  {
    title: 'Title 6',
    subTitle: 'SubTitle 6'
  }
];

export const searchItemsWithIcons: IconItem[] = [
  {
    title: 'Title 1',
    subTitle: 'SubTitle 1',
    iconName: 'icons/sport/id-1'
  },
  {
    title: 'Title 2',
    subTitle: 'SubTitle 2',
    iconName: 'icons/sport/id-2'
  },
  {
    title: 'Title 3',
    subTitle: 'SubTitle 3',
    iconName: 'icons/sport/id-3'
  },
  {
    title: 'Title 4',
    subTitle: 'SubTitle 4',
    iconName: 'icons/sport/id-4'
  },
  {
    title: 'Title 5',
    subTitle: 'SubTitle 5',
    iconName: 'icons/sport/id-5'
  },
  {
    title: 'Title 6',
    subTitle: 'SubTitle 6',
    iconName: 'icons/sport/id-6'
  }
];

export const getFilteredItems = (
  items: BasicItem[],
  query: string
): BasicItem[] =>
  items.filter(({ title }) =>
    title.toLowerCase().includes(query.toLowerCase())
  );
