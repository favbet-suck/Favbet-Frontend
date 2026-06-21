const maybeArray = (value: Array<string | number> | undefined) =>
  Array.isArray(value) ? value : [];
const getSFixed = (fixedCount: number) =>
  fixedCount > 0 ? `${fixedCount}F + ` : '';
const toMultiple =
  ({
    eventsCount,
    fixedCount,
    sFixed
  }: {
    eventsCount: number;
    fixedCount: number;
    sFixed: string;
  }) =>
  (item: string | number) =>
    `${sFixed}${item}/${eventsCount - fixedCount}`;

export const getMultiSystemVariants = (
  eventsCount: number,
  fixedCount = 0,
  listOfVariants?: Array<string | number>
): string[] => {
  const sFixed = getSFixed(fixedCount);

  return maybeArray(listOfVariants).map(
    toMultiple({ eventsCount, fixedCount, sFixed })
  );
};
