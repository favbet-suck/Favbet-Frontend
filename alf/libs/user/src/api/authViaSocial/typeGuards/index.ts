import { isObject } from 'lodash-es';
import { ResponseAccountBlockedErrorData } from '../types';

export const isRestrictedUserError = (
  data: unknown
): data is ResponseAccountBlockedErrorData =>
  isObject(data) && 'blockCode' in data;
