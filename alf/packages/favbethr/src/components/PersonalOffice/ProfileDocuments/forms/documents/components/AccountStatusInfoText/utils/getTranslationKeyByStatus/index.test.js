import getTranslationKeyByStatus from '.';

describe('packages/favbethr/src/components/PersonalOffice/ProfileDocuments/forms/documents/components/AccountStatusInfoText/utils/getTranslationKeyByStatus', () => {
  it('should return valid key for "Not Verified" status', () => {
    const result = getTranslationKeyByStatus({ isNotVerified: true });
    const expected = 'web.personaloffice.documents.info.nonverified';

    expect(result).toBe(expected);
  });

  it('should return empty string for not "Not Verified" status', () => {
    const result = getTranslationKeyByStatus({ isNotVerified: false });
    const expected = '';

    expect(result).toBe(expected);
  });

  it('should return empty string for not "In Pending" status', () => {
    const result = getTranslationKeyByStatus({
      isPassportInVerification: false
    });
    const expected = '';

    expect(result).toBe(expected);
  });
});
