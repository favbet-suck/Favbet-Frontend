export const extractActionType = (smarticoFrame: string) => {
  return smarticoFrame?.split('/')[1] || '';
};
