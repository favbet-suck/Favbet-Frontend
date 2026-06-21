export const getSecondsLeft = (targetDateStr: string): number => {
  const targetDate = new Date(targetDateStr);
  const now = new Date();
  const timeDifference = targetDate.getTime() - now.getTime();
  return Math.floor(timeDifference);
};
