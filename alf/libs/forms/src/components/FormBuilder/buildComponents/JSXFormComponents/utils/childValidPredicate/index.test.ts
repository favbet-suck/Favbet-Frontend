import childValidPredicate from '.';

jest.mock('react', () => ({ isValidElement: jest.fn((v) => v.isValid) }));

const mockComponentDefaultProps = {
  isValid: true,
  props: {}
};

type Component = React.ReactNode & { type?: string };

describe('libs/forms/components/FormBuilder/buildComponents/JSXFormComponents/utils/childValidPredicate', () => {
  it('should return true data for "form-field" react-element', () => {
    const invertedFormComponents = {
      randomFormComponent: 'random-form-component'
    };
    const data = {
      ...mockComponentDefaultProps,
      type: 'randomFormComponent'
    } as unknown as Component;
    const result = childValidPredicate({ invertedFormComponents })(data);
    const expected = true;

    expect(result).toBe(expected);
  });

  it('should return false data for not "form-field" react-element', () => {
    const invertedFormComponents = {
      randomFormComponent: 'random-form-component'
    };
    const data = {
      ...mockComponentDefaultProps,
      type: 'invalidRandomFormComponent'
    } as unknown as Component;
    const result = childValidPredicate({ invertedFormComponents })(data);
    const expected = false;

    expect(result).toBe(expected);
  });

  it('should return false data for "form-field" not react-element', () => {
    const invertedFormComponents = {
      randomFormComponent: 'random-form-component'
    };
    const data = {
      ...mockComponentDefaultProps,
      type: 'invalidRandomFormComponent',
      isValid: false
    } as unknown as Component;
    const result = childValidPredicate({ invertedFormComponents })(data);
    const expected = false;

    expect(result).toBe(expected);
  });
});
