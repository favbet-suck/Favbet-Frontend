import { getContentKeys } from './index';

const t = (v: string) => v;

describe('libs/games/GamePlay/CasinoPlay/UnavailablePlay/hooks/useUnavailableGame/getContentKeys', () => {
  it('should return valida data for Additional Info Required with non-empty docs', () => {
    const data = {
      accountStatuses: { isAdditionalInformationRequired: true },
      uploadAdditionalInfoDocTypes: ['random-item'],
      t
    };
    const result = getContentKeys(data);
    const expected = {
      title: 'casino.unavailablegame.title.additionalInformationUpload',
      button: 'casino.unavailableGame.button'
    };

    expect(result).toStrictEqual(expected);
  });

  it('should return valida data for Additional Info Required with empty docs', () => {
    const data = {
      t,
      accountStatuses: { isAdditionalInformationRequired: true },
      uploadAdditionalInfoDocTypes: []
    };
    const result = getContentKeys(data);
    const expected = {
      title: 'casino.unavailablegame.title.additionalInfoOther'
    };

    expect(result).toStrictEqual(expected);
  });

  it('should return valida data for Passoprt in Verification', () => {
    const data = {
      t,
      accountStatuses: { isPassportInVerification: true },
      uploadAdditionalInfoDocTypes: []
    };
    const result = getContentKeys(data);
    const expected = {
      title: 'casino.unavailablegame.title.passportInVerification'
    };

    expect(result).toStrictEqual(expected);
  });

  it('should return valida data for Not Verified', () => {
    const data = {
      t,
      accountStatuses: { isNotVerified: true },
      uploadAdditionalInfoDocTypes: []
    };
    const result = getContentKeys(data);
    const expected = {
      title: 'casino.unavailablegame.title.notVerified',
      button: 'casino.unavailableGame.button'
    };

    expect(result).toStrictEqual(expected);
  });
});
