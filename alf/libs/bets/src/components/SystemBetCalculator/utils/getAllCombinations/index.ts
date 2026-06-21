export const getAllCombinations = <T>() => {
  let res: T[][] = [];
  const combinations = (
    arr: T[],
    k: number,
    start: number,
    idx: number,
    current: T[]
  ) => {
    if (idx === k) {
      res.push([...current]);
      return;
    }
    for (let i = start; i < arr.length; ++i) {
      current[idx] = arr[i]; // eslint-disable-line
      combinations(arr, k, i + 1, idx + 1, current);
    }
  };

  return (arr: T[], k: number): T[][] => {
    res = [];
    combinations(arr, k, 0, 0, []);
    return res;
  };
};
