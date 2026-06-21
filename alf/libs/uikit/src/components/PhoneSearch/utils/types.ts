export type CountryItem = {
  iso1Code: string;
  countryName?: string;
  phoneCode: string;
};

export type CreateValueProps = {
  valueProp: {
    number: string;
    isoCode: string;
  };
  codesListItems: CountryItem[];
};

export type CreateValueFunction = (
  number: string | null,
  isoCode?: string | null
) => {
  number: string;
  isoCode: string;
};
