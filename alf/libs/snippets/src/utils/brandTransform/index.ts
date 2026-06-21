export const brandTransform = (
  snippetString: string,
  replacements: Record<string, string>
): string => {
  if (!Object.keys(replacements).length) {
    return snippetString;
  }
  return snippetString.replace(/{{\s*(brand_\w+)\s*}}/g, (match, key) => {
    return key in replacements ? replacements[key] : match;
  });
};
