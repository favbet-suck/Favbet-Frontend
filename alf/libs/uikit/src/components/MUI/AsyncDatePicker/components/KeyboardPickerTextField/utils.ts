export const maskedDateFormatter =
  (mask: string, placeholder?: string) => (value: string) => {
    let result = '';
    const parsed = value.replace(/[^\d]+/gi, '');

    if (parsed === '') {
      return parsed;
    }

    let i = 0;
    let n = 0;
    while (i < mask.length) {
      const maskChar = mask[i];
      const isChar = maskChar.match(/[a-z]/i);

      if (isChar && n < parsed.length) {
        const parsedChar = parsed[n];
        result += parsedChar;
        n += 1;
      } else {
        result += placeholder ? placeholder[i] : maskChar;
      }
      i += 1;
    }

    return result;
  };
