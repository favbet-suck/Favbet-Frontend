import { EXTERNAL, INTERNAL } from '@namespace/account';
import { isShowUploadFilesButton } from '.';

describe('favbetcom/src/components/PersonalOffice/ProfileDocuments/components/ProfileDocumentsFormWrapper/components/ProfileDocumentsForm/components/VerificationActions', () => {
  it('show upload-files button for INTERNAL option', () => {
    const data = {
      isDocumentsUpload: false,
      verificationOption: [INTERNAL]
    };
    const result = isShowUploadFilesButton(data);
    const expected = true;

    expect(result).toEqual(expected);
  });

  it('hide upload-files button for EXTERNAL only', () => {
    const data = {
      isDocumentsUpload: false,
      verificationOption: [EXTERNAL]
    };
    const result = isShowUploadFilesButton(data);
    const expected = false;

    expect(result).toEqual(expected);
  });

  it('hide upload-files button for INTERNAL and isDocumentsUpload: true', () => {
    const data = {
      isDocumentsUpload: true,
      verificationOption: [INTERNAL]
    };
    const result = isShowUploadFilesButton(data);
    const expected = false;

    expect(result).toEqual(expected);
  });
});
