import { isEmpty } from 'lodash-es';
import { propOr } from 'ramda';
import { BsWagerBonusType } from '../../../types';
import { useBonusesStore } from '../../store';

const selectBsWagerBonus = () => propOr({}, 'bsWagerBonus');
export const useIsBsWagerBonusActive = () => {
  const bsWagerBonus = useBonusesStore<BsWagerBonusType>(selectBsWagerBonus());

  return !isEmpty(bsWagerBonus);
};
