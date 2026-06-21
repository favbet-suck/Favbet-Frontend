import { render } from '@testing-library/react';
import { FormValidationMap } from '@alf/validators';
import JSXFormComponents from '.';

type ValidItemProps = {
  rules?: { message: string };
  // eslint-disable-next-line react/no-unused-prop-types
  validationTypes?: { type: string; parameters: unknown[] }[];
};

describe('libs/forms/FormBuilder/JSXFormComponents', () => {
  it('should render valid element', () => {
    const ValidItem = ({ rules }: ValidItemProps) => (
      <div data-rules={rules?.message} />
    );
    const formComponentsMap = { randomValue: ValidItem } as unknown as Record<
      string,
      React.ComponentType<unknown>
    >;
    const formValidationMap = {
      validItemValidation: () => ({ message: 'test-validation' })
    } as unknown as FormValidationMap;

    const { container } = render(
      <JSXFormComponents
        formComponentsMap={formComponentsMap}
        formValidationMap={formValidationMap}
      >
        <ValidItem
          validationTypes={[{ type: 'validItemValidation', parameters: [] }]}
        />
      </JSXFormComponents>
    );

    const result = container.querySelector(`[data-rules="test-validation"]`);

    expect(result).toBeInTheDocument();
  });

  it('should not render invalid element with "rules" prop', () => {
    const InvalidItem = ({ rules }: ValidItemProps) => (
      <div data-rules={rules?.message} />
    );
    const formComponentsMap = {
      randomValue2: InvalidItem
    } as unknown as Record<string, React.ComponentType<unknown>>;
    const formValidationMap = {} as unknown as FormValidationMap;

    const { container } = render(
      <JSXFormComponents
        formComponentsMap={formComponentsMap}
        formValidationMap={formValidationMap}
      >
        <InvalidItem
          validationTypes={[{ type: 'invalidItemValidation', parameters: [] }]}
        />
      </JSXFormComponents>
    );

    const result = container.querySelector(
      `[data-rules="invalid-item-validation"]`
    );

    expect(result).toBeNull();
  });
});
