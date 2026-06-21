import { DOCUMENT_TYPES } from '../../../../constants';
import { EXTERNAL, INTERNAL } from '../../constants';

export type VerificationMethod = typeof EXTERNAL | typeof INTERNAL;

const getJumioModeMethods = (
  documentTypeId: number,
  country?: string
): VerificationMethod[] | undefined => {
  if (country === 'UA') {
    const methodsByTypeId: Record<number, VerificationMethod[]> = {
      [DOCUMENT_TYPES.IDCARD]: [EXTERNAL, INTERNAL],
      [DOCUMENT_TYPES.PASSPORT]: [INTERNAL]
    };

    return methodsByTypeId[documentTypeId];
  }

  return [INTERNAL];
};

export default getJumioModeMethods;
