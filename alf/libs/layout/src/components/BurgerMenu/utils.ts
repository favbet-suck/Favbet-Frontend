export const filterMenuItems = (
  items: Record<
    string,
    {
      userSegments: string[];
      [x: string]: unknown;
    }
  >,
  filterSegments: (segments: string[]) => boolean
) =>
  Object.keys(items).reduce(
    (acc, item) =>
      filterSegments(items[item].userSegments)
        ? { ...acc, [item]: { ...items[item] } }
        : acc,
    {}
  );
