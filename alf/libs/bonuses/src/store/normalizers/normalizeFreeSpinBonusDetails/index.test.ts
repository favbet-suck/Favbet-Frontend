import { FFunction } from '@namespace/i18n';
import { freeSpinStates } from '../../../constants';
import {
  freeSpinBonus,
  normalizedExpiredFreeSpinBonus,
  normalizedFreeSpinBonus,
  normalizedProposedFreeSpinBonus,
  normalizedWageringFreeSpinBonus,
  translationsMocks,
  userData
} from '../../../mocks';
import { mockFormatters } from '../../../mocks/dateFormatter';
import { normalizeFreeSpinBonusDetails } from './index';

describe('bonuses/normalizers/normalizeFreeSpinBonusDetails', () => {
  it('normalizeFreeSpinBonusDetails should return normalized bonus for correct render ', () => {
    const normalizedBonus = normalizeFreeSpinBonusDetails({
      bonusData: freeSpinBonus,
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      getCurrencySymbol: jest.fn()
    });

    expect(normalizedBonus).toStrictEqual(normalizedFreeSpinBonus);
  });

  it('normalizeFreeSpinBonusDetails should return normalized wagering bonus', () => {
    const normalizedBonus = normalizeFreeSpinBonusDetails({
      bonusData: { ...freeSpinBonus, state: freeSpinStates.FREESPIN_WAGERING },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      getCurrencySymbol: jest.fn()
    });

    expect(normalizedBonus).toStrictEqual(normalizedWageringFreeSpinBonus);
  });

  it(`normalizeFreeSpinBonusDetails should return normalized wagering bonus if outputMaxTotal = 0`, () => {
    const normalizedBonus = normalizeFreeSpinBonusDetails({
      bonusData: {
        ...freeSpinBonus,
        state: freeSpinStates.FREESPIN_WAGERING,
        outputMaxTotal: '0'
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      getCurrencySymbol: jest.fn()
    });

    expect(normalizedBonus).toStrictEqual({
      ...normalizedWageringFreeSpinBonus,
      bonusDetailsList: [
        {
          name: 'Game:',
          value: 'Reel Joke'
        },
        {
          name: 'Free spins:',
          value: '7 Free spins'
        }
      ],
      buttonType: '',
      countdownTimerTitle: 'Time for activity',
      isShowButton: false,
      isShowWagerButton: false,
      isWagerEnabled: false,
      outputMaxTotal: '0'
    });
  });

  it('normalizeFreeSpinBonusDetails should return normalized proposed bonus', () => {
    const normalizedBonus = normalizeFreeSpinBonusDetails({
      bonusData: {
        ...freeSpinBonus,
        state: freeSpinStates.FREESPIN_PROPOSED
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      getCurrencySymbol: jest.fn()
    });

    expect(normalizedBonus).toStrictEqual(normalizedProposedFreeSpinBonus);
  });

  it('normalizeFreeSpinBonusDetails should return normalized proposed bonus if outputBetTotal > 0', () => {
    const normalizedBonus = normalizeFreeSpinBonusDetails({
      bonusData: {
        ...freeSpinBonus,
        state: freeSpinStates.FREESPIN_PROPOSED,
        outputBetTotal: 10
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      getCurrencySymbol: jest.fn()
    });

    expect(normalizedBonus).toStrictEqual({
      ...normalizedProposedFreeSpinBonus,
      outputBetTotal: 10,
      progressBarStatus: 'disabled'
    });
  });

  it('normalizeFreeSpinBonusDetails should return normalized expired bonus', () => {
    const normalizedBonus = normalizeFreeSpinBonusDetails({
      bonusData: {
        ...freeSpinBonus,
        state: freeSpinStates.FREESPIN_EXPIRED
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      getCurrencySymbol: jest.fn()
    });

    expect(normalizedBonus).toStrictEqual(normalizedExpiredFreeSpinBonus);
  });

  it('normalizeFreeSpinBonusDetails should make activation button type if bonus status is -1', () => {
    const normalizedBonus = normalizeFreeSpinBonusDetails({
      bonusData: {
        ...freeSpinBonus,
        state: freeSpinStates.FREESPIN_ACCEPT_REQUEST
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      getCurrencySymbol: jest.fn()
    });

    expect(normalizedBonus.buttonType).toEqual('activation');
  });

  it('normalizeFreeSpinBonusDetails should make accept button type if accept mode has status 1 or 2', () => {
    const normalizedBonus = normalizeFreeSpinBonusDetails({
      bonusData: {
        ...freeSpinBonus,
        state: -100,
        acceptMode: 1
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      getCurrencySymbol: jest.fn()
    });

    expect(normalizedBonus.buttonType).toEqual('accept');
  });

  it('normalizeFreeSpinBonusDetails should make play button type if bonus state is 1', () => {
    const normalizedBonus = normalizeFreeSpinBonusDetails({
      bonusData: {
        ...freeSpinBonus,
        state: freeSpinStates.FREESPIN_RELEASED
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      getCurrencySymbol: jest.fn()
    });

    expect(normalizedBonus.buttonType).toEqual('play');
  });

  it('normalizeFreeSpinBonusDetails should make start button type if accept mode has status 10 or 11', () => {
    const normalizedBonus = normalizeFreeSpinBonusDetails({
      bonusData: {
        ...freeSpinBonus,
        state: -100,
        acceptMode: 10
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      getCurrencySymbol: jest.fn()
    });

    expect(normalizedBonus.buttonType).toEqual('start');
  });

  it(`normalizeFreeSpinBonusDetails should make resume button type if accept
    mode has status 10 or 11 and outputBetTotal > 0`, () => {
    const normalizedBonus = normalizeFreeSpinBonusDetails({
      bonusData: {
        ...freeSpinBonus,
        state: -100,
        acceptMode: 10,
        outputBetTotal: 10
      },
      userData,
      t: jest.fn((value) => translationsMocks[value]),
      f: mockFormatters('utc') as FFunction,
      getCurrencySymbol: jest.fn()
    });

    expect(normalizedBonus.buttonType).toEqual('resume');
  });
});
