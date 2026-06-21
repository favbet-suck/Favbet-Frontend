export const calculateToCryptoByRate = (sum: number, rate: number) => {
  return Math.floor(sum * rate * 1e8) / 1e8;
};
