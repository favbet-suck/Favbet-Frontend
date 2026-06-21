type TypeCountry = { iso1Code: string; phoneCode: string };
type TypeValue = { isoCode: string; number: string };
type TypeData = { countries: TypeCountry[] };
type TypeRules = { required?: boolean; minLength?: number; maxLength?: number };

const getCodeByISOCode = (
  items: TypeCountry[] = [],
  value: string
): string | undefined => items.find((i) => i.iso1Code === value)?.phoneCode;

export const phoneComplexValidation = (
  value: TypeValue,
  data: TypeData,
  rules: TypeRules = {}
): string | true => {
  const { isoCode, number } = value;
  const { countries } = data;
  const { required, minLength, maxLength } = rules;
  const countryCode = getCodeByISOCode(countries, isoCode);
  const extractedNumber = countryCode
    ? number.replace(countryCode, '')
    : number;

  if (required && !extractedNumber) {
    return 'validators.requiredValidator';
  }

  if (minLength && extractedNumber.length < minLength) {
    return `validators.minLengthValidator {${minLength}}`;
  }

  if (maxLength && extractedNumber.length > maxLength) {
    return `validators.maxLengthValidator {${maxLength}}`;
  }

  return true;
};
