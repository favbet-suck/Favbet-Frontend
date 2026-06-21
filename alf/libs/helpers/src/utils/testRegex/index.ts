export const testRegex = (regex: RegExp, text: string) => {
  if (!text) {
    return false;
  }

  const trimmedText = text.trim();

  return regex.test(trimmedText);
};
