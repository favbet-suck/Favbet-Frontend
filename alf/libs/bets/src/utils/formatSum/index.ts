import { isString } from 'lodash-es';

export const formatSum = (type: string, value?: string) => {
  if (isString(value)) {
    if (value.includes('>')) {
      return { [`sum_${type}_up`]: Number(value.replace(/\D/g, '')) };
    }
    if (value.includes('<')) {
      return { [`sum_${type}_lower`]: Number(value.replace(/\D/g, '')) };
    }
  }
  return { [`sum_${type}_up`]: 0 };
};
