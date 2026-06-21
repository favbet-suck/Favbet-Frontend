import { RequiredFunction } from './type';

export const requiredVarious: RequiredFunction = (
  value = 'validators.requiredValidator'
) => ({ required: value });
