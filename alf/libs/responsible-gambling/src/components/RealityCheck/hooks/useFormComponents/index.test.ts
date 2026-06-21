import useFormComponents from './index';

describe('libs/responsible-gambling/RealityCheck/useFormComponents', () => {
  it('should return "edit" button for "isEdit" false', () => {
    const result = useFormComponents({
      isEdit: false,
      minValue: 0,
      onCancel: jest.fn(),
      onEdit: jest.fn(),
      isActive: true
    });
    const expected = expect.arrayContaining([
      expect.objectContaining({
        value: 'responsibleGambling.realityCheck.edit'
      })
    ]);

    expect(result).toEqual(expected);
  });

  it('should not return "edit" button for "isEdit" true', () => {
    const result = useFormComponents({
      isEdit: true,
      minValue: 0,
      onCancel: jest.fn(),
      onEdit: jest.fn(),
      isActive: true
    });
    const expected = expect.arrayContaining([
      expect.objectContaining({
        value: 'responsibleGambling.realityCheck.edit'
      })
    ]);

    expect(result).not.toEqual(expected);
  });

  it('should return "save" & "cancel" buttons for "isEdit" true', () => {
    const result = useFormComponents({
      isEdit: true,
      minValue: 0,
      onCancel: jest.fn(),
      onEdit: jest.fn(),
      isActive: true
    });
    const expected = expect.arrayContaining([
      expect.objectContaining({
        value: 'responsibleGambling.realityCheck.save'
      }),
      expect.objectContaining({
        value: 'responsibleGambling.realityCheck.cancel'
      })
    ]);

    expect(result).toEqual(expected);
  });
});
