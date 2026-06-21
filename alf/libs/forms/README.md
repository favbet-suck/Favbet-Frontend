## Forms
### FormBuilder
Form builder component create form with fields from the `components` array and wrap it with *react-hook-form* `FormContext`.
Children of this form can use methods of `useForm` hook through `useFormContext`.

##### Form builder props:

* `components` - array of objects, that configure form fields.
Each item should have `type` & `name` fields and may have a list of other fields.
E.g.: `inputType` - default value 'text' or `isOnChangeValidation` - add onChange validation to form field, better do not use with async validations. Default value `false`.

```js
[
  {
    type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
    inputType: 'password',
    name: 'new-password',
    label: 'register.steps.welcome.password',
    placeholder: 'register.steps.welcome.passwordPlaceholder',
    hint: 'personalOffice.profile.changePassword.newPasswordHint',
    classNames: {
      inputClassName,
      labelClassName,
      wrapperClassName: `${baseStyle.inputWrapper} ${inputWrapperClassName}`,
      hintClassName: baseStyle.passwordHint
    },
    validationTypes: [
      FORM_VALIDATION_TYPES.REQUIRED,
      FORM_VALIDATION_TYPES.PASSWORD_REGEX,
      {
        type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
        params: [14]
      }
    ],
    isOnChangeValidation: true
  },
]
``` 

* `onSubmit` - function, form submit function, have two arguments object `fields` and object `methods`(methods from `useForm`, e.g. `reset`)
  
* `formConfig` - object, form configuration for `useForm` from *react-hook-form* (e.g `mode`, `defaultValues`). Default value:

```js
{
  mode: 'onSubmit',
  reValidateMode: 'onBlur'
}
```

* `componentsMap` - object, overwrites or add components types to default in `formComponentsMap` from *./componentsMap*. For adding custom form fields.

```js
{
  [type]: CustomComponent,
}
```

* `validationMap` - object, overwrites or add validation types to default in `formValidationMap` from *./validationMap*. For adding custom validations. 

```js
{
  [type]: customValidation,
}
```
Dynamic validation can't be added via 'validationMap'. Dynamic validation possible only in custom components for form fields.

```js
  const methods = useFormContext();
  const { watch } = methods;
  
    return (
      <CustomComponent
        rules={{
          ...rules,
          ...createAsyncValidator((value) =>
            customValidator(value, watch('someFieldName'))
          )
        }}
        
      />
    );
```

* `formProps` - object, includes props that could be required for some form fields(e.g. config from CMS)
  
* `children` - for additional components, that's might need `FormContext` methods

### Examples
To overwrite existing or add new custom component you need to add it to `componentsMap`(*packages/probet-vip/src/components/ShortRegister/components/Form/index.js*).

```js
export const Form = (props) => {
  const defaultValues = {
    confirmAge: true,
    phone: { number: '', code: '' }
  };
  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.REG_PHONE,
      name: 'phone',
      label: 'register.steps.personalInfo.mobile',
      classNames: {
        wrapperClassName: styles.phone,
        labelClassName: styles.label
      },
      validationTypes: [FORM_VALIDATION_TYPES.PHONE_WITH_CODE]
    },

    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'shortReg.register',
      classNames: {
        className: styles.button
      }
    },
    {
      type: STEP_COMPONENTS_TYPES.CONFIRM_AGE_FIELD,
      name: 'confirmAge',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.confirmAge']
        }
      ],
      classNames: {
        wrapperClassName: styles.checkboxWrapper,
        classNames: {
          labelClassName: styles.label,
          checkboxTextClassName: styles.checkboxText
        }
      }
    }
  ];

  const onSubmit = useCallback(
  );

  return (
    <FormBuilder
      componentsMap={stepComponentsMap}
      components={componentsList}
      formConfig={{ defaultValues }}
      onSubmit={onSubmit}
    />
  );
};
```

Example of `componentsMap`(*packages/probet-vip/src/components/ShortRegister/components/Form/constants.js*).

```js
export const STEP_COMPONENTS_TYPES = {
  CONFIRM_AGE_FIELD: 'confirm-age-field'
};

export const stepComponentsMap = {
  [STEP_COMPONENTS_TYPES.CONFIRM_AGE_FIELD]: ConfirmAgeField
};
```

You can use `useFormContext` in all components added to `components` list and all `children` components. 
Example of component with custom dynamic validation(*libs/core/src/components/PasswordRecovery/steps/forms/components/RepeatPasswordField.js*).

```js
const RepeatPasswordField = ({ name, rules = {}, ...props }) => {
  const methods = useFormContext();
  const { watch } = methods;

  return (
    <InputField
      name={name}
      rules={{
        ...rules,
        ...compareValidator(
          () => watch('newPassword', null),
          'personalOffice.profile.changePassword.comparePasswords'
        )
      }}
      {...props}
    />
  );
};

export default RepeatPasswordField;
```

### Examples of React Way FormBuilder children (JSON configs -> JSX components)

**Note 1**: It's possible to only one way: either passing **JSX-components** as children or passing **JSON configs** as "components" property. If you try to mix it, only "components" property will be applied.

```js
<FormBuilder
    // components={componentsList}
    formMethods={formMethods}
    {...}
>
    ...
```
**Note 2**: It's allowed to pass both types of components: **HTML** elements and **JSX** components ones.

```js
<div> Native Element Head </div>

<div id="wrapper">
    <EmailInputField
        dataRole="login-page-login-input"
        name="email"
        validationTypes={
            usernameRequired ? [FORM_VALIDATION_TYPES.REQUIRED] : []
        }
        ...
/>
</div>

<PasswordField
    dataRole="login-page-password-input"
    rulesList={[]}
    validationTypes={passwordRequired
        ? [FORM_VALIDATION_TYPES.REQUIRED]
        : []}
    ...
/>

...

</FormBuilder>
```