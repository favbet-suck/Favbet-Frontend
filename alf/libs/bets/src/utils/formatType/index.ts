import { BET_TYPES } from '../../constants';

export const formatType = (value: string | number) => {
  const singleType = 'single';
  const types = {
    [BET_TYPES.SINGLE]: singleType,
    [BET_TYPES.MULTIPLE]: 'multiple',
    [BET_TYPES.SYSTEM]: 'system',
    [BET_TYPES.MULTI_SYSTEM]: 'system'
  };

  return types[Number(value)] ?? singleType;
};
