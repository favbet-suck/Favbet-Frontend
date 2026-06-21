export const isMatchTime = (
  startTime: number | null,
  endTime: number | null
): boolean => {
  const now = Date.now() / 1000;

  if (!startTime && !endTime) {
    return true;
  }

  if (startTime && now < startTime) {
    return false;
  }

  if (endTime && now > endTime) {
    return false;
  }

  return true;
};
