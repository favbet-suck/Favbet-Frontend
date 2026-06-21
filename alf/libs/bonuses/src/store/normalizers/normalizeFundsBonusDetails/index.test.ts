import { FFunction } from '@namespace/i18n';
import { fundsStates } from '../../../constants';
import {
  crmFundsBonus,
  normalizedActivatedFundsBonus,
  normalizedCrmFundsBonus,
  normalizedNotAchievedFundsBonus,
  normalizedProposedCashbackFundsBonus,
  normalizedProposedMaxTotalFundsBonus,
  normalizedWageringFundsBonus,
  normalizedWageringNonCashbackFundsBonus,
  translationsMocks,
  userData
} from '../../../mocks';
import { mockFormatters } from '../../../mocks/dateFormatter';
import { normalizeFundsBonusDetails } from './index';

describe('bonuses/normalizers/normalizeFundsBonusDetails', () => {
  it('normalizeFundsBonusDetails should return normalized bonus for correct render ', () => {
    const normalizedBonus = normalizeFundsBonusDetails({
      bonusData: crmFundsBonus,
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      isShowServices: true
    });

    expect(normalizedBonus).toStrictEqual(normalizedCrmFundsBonus);
  });

  it('normalizeFundsBonusDetails should return normalized bonus in proposed status', () => {
    const normalizedBonus = normalizeFundsBonusDetails({
      bonusData: { ...crmFundsBonus, state: fundsStates.BONUS_PROPOSED },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      isShowServices: true
    });

    expect(normalizedBonus).toStrictEqual(normalizedProposedCashbackFundsBonus);
  });

  it('normalizeFundsBonusDetails should return normalized non cashback bonus if status is proposed and outputMaxTotal > 0', () => {
    const normalizedBonus = normalizeFundsBonusDetails({
      bonusData: {
        ...crmFundsBonus,
        state: fundsStates.BONUS_PROPOSED,
        outputMaxTotal: 10,
        isCashback: false
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      isShowServices: true
    });

    expect(normalizedBonus).toStrictEqual(normalizedProposedMaxTotalFundsBonus);
  });

  it('normalizeFundsBonusDetails should return normalized bonus in wagering state', () => {
    const normalizedBonus = normalizeFundsBonusDetails({
      bonusData: {
        ...crmFundsBonus,
        state: fundsStates.BONUS_WAGERING
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      isShowServices: true
    });

    expect(normalizedBonus).toStrictEqual(normalizedWageringFundsBonus);
  });

  it('normalizeFundsBonusDetails should return normalized non cashback bonus in wagering state', () => {
    const normalizedBonus = normalizeFundsBonusDetails({
      bonusData: {
        ...crmFundsBonus,
        state: fundsStates.BONUS_WAGERING,
        isCashback: false
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      isShowServices: true
    });

    expect(normalizedBonus).toStrictEqual(
      normalizedWageringNonCashbackFundsBonus
    );
  });

  it('normalizeFundsBonusDetails should return normalized activated bonus if bonusSum is > 0', () => {
    const normalizedBonus = normalizeFundsBonusDetails({
      bonusData: {
        ...crmFundsBonus,
        state: fundsStates.BONUS_ACTVATED,
        bonusSum: '10.00'
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      isShowServices: true
    });

    expect(normalizedBonus).toStrictEqual(normalizedActivatedFundsBonus);
  });

  it('normalizeFundsBonusDetails should return normalized not achieved bonus', () => {
    const normalizedBonus = normalizeFundsBonusDetails({
      bonusData: {
        ...crmFundsBonus,
        state: fundsStates.BONUS_INCOME_NOT_ACHIEVED
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      isShowServices: true
    });

    expect(normalizedBonus).toStrictEqual(normalizedNotAchievedFundsBonus);
  });

  it('normalizeFundsBonusDetails should return accept button type in wagering status with 1 or 2 acceptMode', () => {
    const normalizedBonus = normalizeFundsBonusDetails({
      bonusData: {
        ...crmFundsBonus,
        state: fundsStates.BONUS_WAGERING,
        acceptMode: 1
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      isShowServices: true
    });

    expect(normalizedBonus.buttonType).toEqual('accept');
  });

  it('normalizeFundsBonusDetails should return start button type in wagering status with 10 or 11 acceptMode', () => {
    const normalizedBonus = normalizeFundsBonusDetails({
      bonusData: {
        ...crmFundsBonus,
        state: fundsStates.BONUS_WAGERING,
        acceptMode: 10
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      isShowServices: true
    });

    expect(normalizedBonus.buttonType).toEqual('start');
  });

  it(`normalizeFundsBonusDetails should return resume button type in wagering
    status with 10 or 11 acceptMode and outputBetTotal > 0`, () => {
    const normalizedBonus = normalizeFundsBonusDetails({
      bonusData: {
        ...crmFundsBonus,
        state: fundsStates.BONUS_WAGERING,
        acceptMode: 10,
        outputBetTotal: 10
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      isShowServices: true
    });

    expect(normalizedBonus.buttonType).toEqual('resume');
  });
});
