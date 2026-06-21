import { TFunction } from '@namespace/i18n';
import {
  ACCENT_COLOR_TYPE_BY_BONUS,
  BONUS_SLIDER_BONUS_TYPES,
  BONUSES_TYPES_FOR_IMAGES,
  PREWAGER_BONUS_TYPE,
  PWS_BONUS_TYPE
} from '../../constants';
import { BsBonusType } from '../../types';
import { formatBsActiveDepositBonuses } from './index';

describe('utils/formatBsActiveDepositBonuses', () => {
  const t = jest.fn(
    (key: string, defaultValue?: string) => `${key}|${defaultValue}`
  ) as TFunction;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('maps prewager and non-prewager bonuses with correct fields', () => {
    const pwbBonus = {
      campaignId: 1,
      campaignName: 'Camp A',
      bonusType: PREWAGER_BONUS_TYPE
    } as unknown as BsBonusType;

    const pwsBonus = {
      campaignId: 2,
      campaignName: 'Camp B',
      bonusType: PWS_BONUS_TYPE
    } as unknown as BsBonusType;

    const result = formatBsActiveDepositBonuses([pwbBonus, pwsBonus], t);

    expect(result).toHaveLength(2);

    // First (prewager)
    expect(result[0].bonusModelId).toBe(1);
    expect(result[0].isBsBonus).toBe(true);
    expect(result[0].type).toBe(BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM);
    expect(result[0].imageColorAccent).toBe(
      ACCENT_COLOR_TYPE_BY_BONUS[BONUSES_TYPES_FOR_IMAGES.BS_PWB_BONUS]
    );
    expect(result[0].fullBonusTitle).toBe(
      'content.bonus.template.name.bs.1|Camp A'
    );

    // Second (non-prewager -> PWS)
    expect(result[1].bonusModelId).toBe(2);
    expect(result[1].isBsBonus).toBe(true);
    expect(result[1].type).toBe(BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM);
    expect(result[1].imageColorAccent).toBe(
      ACCENT_COLOR_TYPE_BY_BONUS[BONUSES_TYPES_FOR_IMAGES.BS_PWS_BONUS]
    );
    expect(result[1].fullBonusTitle).toBe(
      'content.bonus.template.name.bs.2|Camp B'
    );

    // t should be called with proper keys and defaults
    expect(t).toHaveBeenCalledWith(
      'content.bonus.template.name.bs.1',
      'Camp A'
    );
    expect(t).toHaveBeenCalledWith(
      'content.bonus.template.name.bs.2',
      'Camp B'
    );
  });
});
