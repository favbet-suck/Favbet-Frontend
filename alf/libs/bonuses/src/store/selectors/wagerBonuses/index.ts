import { camelizeKeys } from 'humps';
import { isEmpty } from 'lodash-es';
import { propOr } from 'ramda';
import {
  BonusConvertationConfigType,
  BsWagerBonusType,
  CrmWagerBonusType,
  NormalizedBsBonusType,
  NormalizedBsWagerBonusType
} from '../../../types';
import { convertBonusFields } from '../../../utils/convertBonusFields';
import { normalizeBonusSystemWager } from '../../normalizers';
import { useBonusesStore } from '../../store';

const selectCrmWagerBonuses = () => propOr([], 'crmWagerBonuses');
const selectBsWagerBonus = () => propOr({}, 'bsWagerBonus');

export const useWagerBonuses = (
  convertationConfig?: BonusConvertationConfigType | Record<string, never>
) => {
  const { rates, fieldsToConvert, currency } = convertationConfig || {};
  const crmWagerBonuses = useBonusesStore<CrmWagerBonusType[]>(
    selectCrmWagerBonuses()
  );
  const bsWagerBonus = useBonusesStore<BsWagerBonusType>(selectBsWagerBonus());

  let wagerBonuses: (NormalizedBsWagerBonusType | CrmWagerBonusType)[] =
    crmWagerBonuses.sort(
      (a, b) =>
        new Date(b.lastUpdate).getTime() - new Date(a.lastUpdate).getTime()
    );

  if (!isEmpty(bsWagerBonus)) {
    const camelizedBonus = camelizeKeys(bsWagerBonus);
    const convertedBsWagerBonus = convertBonusFields({
      bonus: camelizedBonus as NormalizedBsBonusType,
      currency,
      rates,
      fieldsToConvert
    }) as Omit<
      BsWagerBonusType,
      'bonusId' | 'campaignUserId' | 'contentTemplate'
    >;

    wagerBonuses = [
      normalizeBonusSystemWager(convertedBsWagerBonus),
      ...wagerBonuses
    ];
  }

  return wagerBonuses;
};
