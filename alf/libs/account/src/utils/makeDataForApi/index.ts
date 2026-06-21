import type { useI18n } from '@namespace/i18n';

type FormatterType = ReturnType<typeof useI18n>['f'];

type MakeDataForApiParams = {
  documentPlaceDate: string | Date;
  documentNumber: string;
  citizenship: string | number;
  documentTypeId: number;
  f: FormatterType;
  pin?: string;
  withTZ?: boolean;
  [key: string]: unknown;
};

const makeDataForApi = ({
  documentPlaceDate,
  documentNumber,
  citizenship,
  documentTypeId,
  f,
  pin: inn,
  withTZ = true,
  ...rest
}: MakeDataForApiParams) => {
  const DATE_FORMATS_TYPES = f.getFormats();
  return {
    documentPlaceDate: f
      .getDateTime({ date: documentPlaceDate, withTZ })
      .toFormat(DATE_FORMATS_TYPES.API),
    documentNumber: documentNumber.toUpperCase(),
    documentTypeId,
    citizenship,
    ...(inn && { pin: inn }),
    ...rest
  };
};

export default makeDataForApi;
