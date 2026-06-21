export const formatBetNumber = (num: string | number) => {
  const parsed = parseFloat(String(num));

  if (parsed % 1 === 0) {
    return parsed.toFixed(0);
  }

  return parsed.toString();
};
