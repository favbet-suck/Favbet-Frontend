import { isEmpty } from 'lodash-es';
import { asyncAttempt } from '@namespace/helpers';
import { getAccountingBonusesCount } from '../../../bonusesCount';

const makeResponseMap = (data: Record<string, number>) => (i: string) =>
  data[i];

export const accountingBonusesCountResponse = async ({
  types
}: {
  types: string[];
}) => {
  if (!types.length) {
    return [];
  }

  const [error, response] = await asyncAttempt(getAccountingBonusesCount, {
    type: types
  });

  if (error) {
    console.error(`An error occurred for bonus types ${types}:`, error);
    return [];
  }

  if (response && !isEmpty(response)) {
    const result = types.map(makeResponseMap(response));

    return result;
  }

  return [];
};
