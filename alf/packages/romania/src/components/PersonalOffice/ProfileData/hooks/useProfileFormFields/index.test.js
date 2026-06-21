import useProfileFormFields from './index';

const SUBMIT_BUTTON_FIELD_VALUE = 'personalOffice.profile.data.save';
const PEP_GROUND_FIELD_NAME = 'pepGround';
const PEP_POSITION_FIELD_NAME = 'pepPosition';

describe('packages/romania/PersonalOffice/ProfileData/useProfileFormFields', () => {
  it('should return "pep-fields" for "isCurrentPepChecked" true', () => {
    const result = useProfileFormFields({ isCurrentPepChecked: true });
    const expected = expect.arrayContaining([
      expect.objectContaining({ name: PEP_GROUND_FIELD_NAME }),
      expect.objectContaining({ name: PEP_POSITION_FIELD_NAME })
    ]);

    expect(result).toEqual(expected);
  });

  it('should not return "pep-fields" for "isCurrentPepChecked" false', () => {
    const result = useProfileFormFields({ isCurrentPepChecked: false });
    const expected = expect.arrayContaining([
      expect.objectContaining({ name: PEP_GROUND_FIELD_NAME }),
      expect.objectContaining({ name: PEP_POSITION_FIELD_NAME })
    ]);

    expect(result).not.toEqual(expected);
  });

  it('should return "save" button field for selected PEP-checkbox', () => {
    const result = useProfileFormFields({
      isInitPepChecked: false,
      isCurrentPepChecked: true
    });
    const expected = expect.arrayContaining([
      expect.objectContaining({ value: SUBMIT_BUTTON_FIELD_VALUE })
    ]);

    expect(result).toEqual(expected);
  });

  it('should not return "save" button field for "isInitPepChecked" true', () => {
    const result = useProfileFormFields({ isInitPepChecked: true });
    const expected = expect.arrayContaining([
      expect.objectContaining({ value: SUBMIT_BUTTON_FIELD_VALUE })
    ]);

    expect(result).not.toEqual(expected);
  });

  it('should not return "save" button field for not PEP-user', () => {
    const result = useProfileFormFields({
      isInitPepChecked: true,
      isCurrentPepChecked: false
    });
    const expected = expect.arrayContaining([
      expect.objectContaining({ value: SUBMIT_BUTTON_FIELD_VALUE })
    ]);

    expect(result).not.toEqual(expected);
  });
});
