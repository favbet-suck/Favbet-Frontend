import { BonusDetailItem } from '../../types';

export type ExtendedBonusDetail = BonusDetailItem & { isDisplay: boolean };

const prepareBonusDetailsList = (
  details: ExtendedBonusDetail[]
): BonusDetailItem[] =>
  details.reduce<BonusDetailItem[]>(
    (memo, { isDisplay, name, value, ...rest }) =>
      isDisplay
        ? [
            ...memo,
            {
              ...rest,
              name,
              value
            }
          ]
        : memo,
    []
  );
export default prepareBonusDetailsList;
