export const parseSearchParams = (search: string) => {
  const searchParams = [...new URLSearchParams(search)];

  return searchParams.reduce<Record<string, string | string[]>>(
    (memo, [key, value]) => {
      let newValue: string | string[] = value;
      const isArray = key.includes('[]');
      const newKey = isArray ? key.slice(0, -2) : key;

      if (isArray) {
        const currentValue = memo[newKey] || [];

        newValue = [...currentValue, value];
      }

      return {
        ...memo,
        [newKey]: newValue
      };
    },
    {}
  );
};
