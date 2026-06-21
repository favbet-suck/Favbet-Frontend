import { camelize } from 'humps';
import { invert } from 'lodash-es';
import { DOCUMENT_TYPES_MAP } from '../../../../constants';
import { METHODS_MAP } from '../../constants';

export type VerificationBackendMethod = keyof typeof METHODS_MAP;
export type VerificationUIType =
  (typeof METHODS_MAP)[VerificationBackendMethod];

export type VerificationOption = {
  type: string;
  verification_methods: VerificationBackendMethod[];
};

const createCompareTypes =
  (value: number, types: Record<string, string>) =>
  (item: VerificationOption) =>
    Number(types[camelize(item.type)]) === value;

const toMethod = (item: VerificationBackendMethod): VerificationUIType =>
  METHODS_MAP[item];

const parseOptionsResponse = (
  items: VerificationOption[],
  type: number
): VerificationUIType[] | undefined => {
  const invertedDocumentTypes = invert(DOCUMENT_TYPES_MAP) as Record<
    string,
    string
  >;
  const item = items.find(createCompareTypes(type, invertedDocumentTypes));

  return item?.verification_methods.map(toMethod);
};

export default parseOptionsResponse;
