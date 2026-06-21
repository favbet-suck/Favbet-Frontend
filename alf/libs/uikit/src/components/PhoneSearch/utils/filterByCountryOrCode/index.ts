import extractNumber from '../extractNumber';

type CountryItem = {
  countryName: string;
  phoneCode: string;
};

const filterByCountryOrCode =
  (value: string) =>
  (item: CountryItem): boolean => {
    const numberOnly = extractNumber(value);
    const loweredValue = value.toLowerCase();
    const names = item.countryName.toLowerCase().split(' ');

    for (const name of names) {
      if (name.startsWith(loweredValue)) {
        return true;
      }
    }

    if (numberOnly.length) {
      return item.phoneCode.includes(numberOnly);
    }

    return false;
  };

export default filterByCountryOrCode;
