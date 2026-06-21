import { isNumber } from 'lodash-es';

const toNumber = (i: string | number) =>
  typeof i === 'number' ? i : Number.parseInt(i, 10);

const filterByOnlyParsedNumbers = (items?: Array<string | number> | null) =>
  Array.isArray(items) ? items.map(toNumber).filter(isNumber) : [];

export default filterByOnlyParsedNumbers;
