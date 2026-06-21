# Validators

Contains all validators used in project.

## Package structure:

- `patterns`: regular expressions used by validators
- `validators`: actually all validators
- `constants`: constants used within `validators` package 
- `utils`: utils used within `validators` package
- `core`: factories for all kinds of validators
- `api`: validation API's

## Validators Types

### `validate`

- `amountValidator`: checking for numbers-only criteria
- `binCardNumberValidate`: composition of `cardTypeValidator` & `luhnValidator`
- `codeValidate`: checking for specific length of number sequence
- `compareValidate`: provides a comparation with passed value
- `compositeValidate`: composition of passed validators group
- `creditCardNumberValidate`: determines whether the value is credit-card number valid
- `docRequestedValidate`: determines whether the value exists among passed options list
- `notEmptyStringValidate`: determines whether the passed string is not empty
- `phoneOnlyNumberValidate`: determines whether the passed value is object with "number" which includes numbers only
- `requiredInputSelectValidate`: determines whether the passed value is object of non-empty "value" & "title" values

### `pattern`

- `charsAndAdditionalSymbolsPattern`: checking for chars (case-insensitive) and special symbols (hyphens "-" & spaces)
- `cpfNumberPattern`: determines whether passed value is CPF number
- `emailPattern`: determines whether the passed value is email
- `ifcCodePattern`: determines whether the passed value is IFS-code (The Indian Financial System Code)
- `multiple10Pattern`: determines whether the passed value is multiples of ten
- `numberFormatPattern`: determines whether the passed value includes numbers only
- `phoneNumberPattern`: determines whether the passed value is phone number
- `regExpPattern`: determines whether the passed value is matched to regular-expression

### `async-validator`

- `minLengthAndCheckPhoneAsync`: determines whether the passed value bigger than MIN and whether it's correct phone
-  `zipCodeAsync`: determines whether the passed value is correct zip-code

### various types
- `cardTypeValidator`: checking for valid card-number
- `luhnValidator`: it's used a "The Luhn Algorithm" to determine whether the value (card-number) provided by a user is accurate
- `maxValidator`: [`max`] determines whether the passed value is less than MAX
  - `withValue`: determines whether to include the maximum value in the error message.
    - when `withValue` is set to `true` (by default), the maximum value will be included in the error message.
    - when `withValue` is set to `false`, the maximum value will not be included in the error message.
- `minValidator`: [`min`] determines whether the passed value is bigger than MIN
  - `withValue`: determines whether to include the maximum value in the error message.
    - when `withValue` is set to `true` (by default), the maximum value will be included in the error message.
    - when `withValue` is set to `false`, the maximum value will not be included in the error message.
- `maxLengthValidator`: determines whether the passed value length is less than MAX
- `minLengthValidator`: determines whether the passed value length is greater than MIN
- `passwordValidator`: determines whether the passed value is valid according to custom rules
- `requiredValidator`: [`required`] determines whether the passed value is existing

## Example of using
- Main place of its usage is `formValidationMap` in `libs/forms/src/components/FormBuilder/validationMap/index.js`:

```js
...
  charsNumberFormatValidator,
  notEmptyStringValidate
} from '@alf/validators';

import { FORM_VALIDATION_TYPES } from '../../../constants';

export const formValidationMap = {
  [FORM_VALIDATION_TYPES.REQUIRED]: requiredValidator,
  [FORM_VALIDATION_TYPES.REQUIRED_INPUT_SELECT]: requiredInputSelectValidate,
  [FORM_VALIDATION_TYPES.ZIP_CODE]: zipCodeAsync,
  ...
```

- Another case: custom validation rules:

```js
...
  const methods = useFormContext();
  const { watch } = methods;
  ...
    return (
      <CustomComponent
        rules={{
          ...rules,
          ...createAsyncValidator((value) =>
            customValidator(value, watch('someFieldName'))
          )
        }}
        ...
      />
    );
...
```

## Validator creation steps:
1. Define the kind of validator, according to `core`'s factories: `async`, `pattern`, `validate`, `various`.
2. Go to `libs/validators/src/validators` and get a relevant folder.
3. If you choose either `pattern` or `validate`, pay attention that there're a defined function TS types (`ValidateFunction` & `PatternFunction`) you have to use.
Example:
  - `libs/validators/src/validators/pattern/emailPattern/index.ts`
  - `libs/validators/src/validators/validate/codeValidate/index.ts`.

4. Write a "predicate" (should return either boolean or error message).
5. Write a tests that will cover all possible conditional cases.
6. Wrap a newly created validator (predicate) with according factory in `libs/validators/src/validators/index.ts`.
7. Import newly created validator within `libs/forms/src/components/FormBuilder/validationMap/index.js` file.