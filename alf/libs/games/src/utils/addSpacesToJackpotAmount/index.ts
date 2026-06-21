export const addSpacesToJackpotAmount = (numStr: number | string): string =>
  `${numStr}`.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
