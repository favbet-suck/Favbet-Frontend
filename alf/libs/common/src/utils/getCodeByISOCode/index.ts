export type CountryCodeItem = {
  iso1Code: string;
  phoneCode: string;
};

export const getCodeByISOCode = (
  items: CountryCodeItem[] = [],
  value?: string
): string | undefined => items.find((i) => i.iso1Code === value)?.phoneCode;
