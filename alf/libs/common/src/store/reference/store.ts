import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import type { ReferenceState } from './types/types';

export const initialReferenceState: ReferenceState = {
  phoneCodes: [],
  countries: [],
  secretQuestions: {},
  registrationCountries: []
};

export const useReferenceStore = createHookStore<ReferenceState>(
  STORE_NAMES.REFERENCE,
  initialReferenceState
);
