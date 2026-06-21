type PreparePagesParams = {
  paginatorNext: Array<number | string>;
  paginatorPrev: Array<number | string>;
  paginatorCurrent: number | string;
};

export const preparePages = ({
  paginatorNext,
  paginatorPrev,
  paginatorCurrent
}: PreparePagesParams): Array<number | string> => [
  ...paginatorPrev,
  paginatorCurrent,
  ...paginatorNext
];
