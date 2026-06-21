export const formatTransactionId = (id: string, maxLength?: number) => {
  if (id.length > (maxLength || 11)) {
    return `${id.slice(0, 5)}...${id.slice(-6)}`;
  }
  return id;
};
