import { createValidationRules, FormValidationMap } from '@alf/validators';
import { FORM_COMPONENTS_TYPES } from '../../../constants';
import { formComponentsMap as defaultComponentsMap } from '../componentsMap';
import { formValidationMap as defaultValidationMap } from '../validationMap';
import JSXFormComponents from './JSXFormComponents';

type ComponentConfig = {
  type: string;
  name?: string;
  key?: string;
  validationTypes?: string[];
  disabled?: boolean;
  isActive?: boolean;
  fields?: ComponentConfig[];
  [key: string]: unknown;
};

type BuildComponentsProps = {
  components?: ComponentConfig[];
  componentsMap?: Record<string, React.ComponentType<unknown>>;
  validationMap?: FormValidationMap;
  formProps?: {
    isDisabled?: boolean;
    [key: string]: unknown;
  };
  childrenComponents?: React.ReactNode;
  isJSXComponents?: boolean;
};

const buildComponents = (props: BuildComponentsProps = {}) => {
  const {
    components = [],
    componentsMap = {},
    validationMap = {},
    formProps = {},
    childrenComponents,
    isJSXComponents
  } = props;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const formComponentsMap: Record<string, React.ComponentType<any>> = {
    ...defaultComponentsMap,
    ...componentsMap
  };
  const formValidationMap: FormValidationMap = {
    ...defaultValidationMap,
    ...validationMap
  };

  if (isJSXComponents) {
    return (
      <JSXFormComponents
        formProps={formProps}
        formComponentsMap={formComponentsMap}
        formValidationMap={formValidationMap}
      >
        {childrenComponents}
      </JSXFormComponents>
    );
  }

  return components
    .filter(({ isActive = true }) => isActive)
    .map(
      ({
        type,
        name,
        key,
        validationTypes,
        disabled,
        fields = [],
        ...rest
      }) => {
        const { isDisabled: isAllFieldsDisabled } = formProps;
        const isDisabledField = disabled ?? isAllFieldsDisabled;
        const Field = formComponentsMap[type];
        const defaultKey = `field-${name || type}`;

        if (Field) {
          if (type === FORM_COMPONENTS_TYPES.FORM_ROW && fields.length > 0) {
            return (
              <Field
                key={key ?? defaultKey}
                name={name}
                disabled={isDisabledField}
                formProps={formProps}
                {...rest}
              >
                {buildComponents({ ...props, components: fields })}
              </Field>
            );
          }

          return (
            <Field
              key={key ?? defaultKey}
              name={name}
              disabled={isDisabledField}
              formProps={formProps}
              rules={createValidationRules(validationTypes, formValidationMap)}
              fields={fields}
              {...rest}
            />
          );
        }

        return null;
      }
    );
};

export default buildComponents;
