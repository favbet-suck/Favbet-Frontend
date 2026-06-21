import useFormComponents from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) })
}));

describe('libs/responsible-gambling/RealityCheck/useFormComponents', () => {
  it('should return "edit" button for "isEdit" false', () => {
    const result = useFormComponents({ isEdit: false, styles: {} });
    const expected = expect.arrayContaining([
      expect.objectContaining({
        value: 'responsibleGambling.realityCheck.edit'
      })
    ]);

    expect(result).toEqual(expected);
  });

  it('should not return "edit" button for "isEdit" true', () => {
    const result = useFormComponents({ isEdit: true, styles: {} });
    const expected = expect.arrayContaining([
      expect.objectContaining({
        value: 'responsibleGambling.realityCheck.edit'
      })
    ]);

    expect(result).not.toEqual(expected);
  });
});
