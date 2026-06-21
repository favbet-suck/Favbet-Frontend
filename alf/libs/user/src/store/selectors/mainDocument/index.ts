import { pathOr } from 'ramda';
import { useUserStore } from '../../store';
import type { Document } from '../../types';

export const selectMainDocument = () => pathOr<Document>({}, ['documents', 0]);

export const useMainDocument = () => useUserStore(selectMainDocument());
