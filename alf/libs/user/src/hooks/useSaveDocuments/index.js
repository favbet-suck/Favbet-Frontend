import { saveDocuments } from '../../api';
import { useDocuments } from '../useDocuments';

export const useSaveDocuments = (data, successCallback, errorCallback) =>
  useDocuments(saveDocuments, data, successCallback, errorCallback);
