type Phone = {
  number?: string;
  isoCode?: string;
};

type FormData = {
  country: string;
  phone?: Phone;
};

interface GetPhoneNumberFieldValueParams {
  formData: FormData;
  defaultPhoneCode: string;
}

type GetPhoneNumberFieldValueReturn = string | undefined;

export const getPhoneNumberFieldValue = ({
  formData,
  defaultPhoneCode
}: GetPhoneNumberFieldValueParams): GetPhoneNumberFieldValueReturn => {
  const isSameCountry = formData.country === formData.phone?.isoCode;
  const phoneNumber = isSameCountry ? formData.phone?.number : defaultPhoneCode;

  return phoneNumber;
};
