import { FFunction } from '@namespace/i18n';
import { riskFreeStates } from '../../../constants';
import {
  normalizedRiskFreeBonus,
  riskFreeBonus,
  translationsMocks
} from '../../../mocks';
import { mockFormatters } from '../../../mocks/dateFormatter';
import { normalizeRiskFreeBonusDetails } from './index';

describe('bonuses/normalizers/normalizeRiskFreeBonusDetails', () => {
  it('normalizeRiskFreeBonusDetails should return normalized bonus for correct render ', () => {
    const normalizedBonus = normalizeRiskFreeBonusDetails({
      bonusData: riskFreeBonus,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction
    });

    expect(normalizedBonus).toStrictEqual(normalizedRiskFreeBonus);
  });

  it('normalizeRiskFreeBonusDetails should return normalized bonus for correct render with active state', () => {
    const normalizedBonus = normalizeRiskFreeBonusDetails({
      bonusData: { ...riskFreeBonus, state: riskFreeStates.ERF_STATE_ACTIVE },
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction
    });

    expect(normalizedBonus).toStrictEqual({
      ...normalizedRiskFreeBonus,
      countdownTimerTitle: 'Time to use',
      buttonType: 'placeBet',
      isActive: true,
      state: 4
    });
  });

  it('normalizeRiskFreeBonusDetails should return normalized bonus with activation status for correct render ', () => {
    const normalizedBonus = normalizeRiskFreeBonusDetails({
      bonusData: {
        ...riskFreeBonus,
        state: riskFreeStates.ERF_STATE_ACTIVATION_REQUEST
      },
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction
    });

    expect(normalizedBonus).toStrictEqual({
      ...normalizedRiskFreeBonus,
      countdownTimerTitle: '',
      buttonType: 'accept',
      isActivation: true,
      isCountdownTimerEnabled: false,
      isActive: false,
      state: 3
    });
  });
});
