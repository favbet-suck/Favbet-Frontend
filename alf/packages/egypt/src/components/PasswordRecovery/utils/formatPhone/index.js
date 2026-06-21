export const formatPhone = (value) => {
  if (!value.startsWith('+')) {
    return `+${value}`;
  }

  return value;
};
