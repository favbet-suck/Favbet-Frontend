import * as api from '../api';
import {
  createAsync,
  createPattern,
  createValidate,
  createVarious
} from '../core';
import { ValidatorValidate } from '../types';
import { zipCodeAsync as zipCodeAsyncPure } from './async/zipCodeAsync';
import { charsAndAdditionalSymbolsPattern as charsAndAdditionalSymbolsPatternPure } from './pattern/charsAndAdditionalSymbolsPattern';
import { cpfNumberPattern as cpfNumberPatternPure } from './pattern/cpfNumberPattern';
import { emailPattern as emailPatternPure } from './pattern/emailPattern';
import { ifcCodePattern as ifcCodePatternPure } from './pattern/ifcCodePattern';
import { multiple10Pattern as multiple10PatternPure } from './pattern/multiple10Pattern';
import { numberFormatPattern as numberFormatPatternPure } from './pattern/numberFormatPattern';
import { phoneNumberPattern as phoneNumberPatternPure } from './pattern/phoneNumberPattern';
import { regExpPattern as regExpPatternPure } from './pattern/regExpPattern';
import { amountValidate as amountValidatePure } from './validate/amountValidate';
import { binCardNumberValidate as binCardNumberValidatePure } from './validate/binCardNumberValidate';
import { birthDateValidate } from './validate/birthDateValidate';
import { codeValidate as codeValidatePure } from './validate/codeValidate';
import { compareValidate as compareValidatePure } from './validate/compareValidate';
import { compositeValidate as compositeValidatePure } from './validate/compositeValidate';
import { creditCardNumberValidate as creditCardNumberValidatePure } from './validate/creditCardNumberValidate';
import { docRequestedValidate as docRequestedValidatePure } from './validate/docRequestedValidate';
import { notEmptyStringValidate as notEmptyStringValidatePure } from './validate/notEmptyStringValidate';
import { phoneOnlyNumberValidate as phoneOnlyNumberValidatePure } from './validate/phoneOnlyNumberValidate';
import phoneSpecificFormatValidate from './validate/phoneSpecificFormatValidate';
import { requiredDateInputValidator as requiredDateInputValidatorPure } from './validate/requiredDateInputValidator';
import { requiredInputSelectValidate as requiredInputSelectValidatePure } from './validate/requiredInputSelectValidate';
import { cardTypeVarious as cardTypeVariousPure } from './various/cardTypeVarious';
import { luhnVarious as luhnVariousPure } from './various/luhnVarious';
import { maxLengthVarious as maxLengthVariousPure } from './various/maxLengthVarious';
import { maxVarious as maxVariousPure } from './various/maxVarious';
import { minLengthVarious as minLengthVariousPure } from './various/minLengthVarious';
import { minVarious as minVariousPure } from './various/minVarious';
import { passwordVarious as passwordVariousPure } from './various/passwordVarious';
import { requiredVarious as requiredVariousPure } from './various/requiredVarious';
import { RegExpPatternFunction } from './types';
import { phoneComplexValidation as phoneComplexValidationPure } from './validate';

export const zipCodeValidator = createAsync(zipCodeAsyncPure);
export const asyncEmailValidator = createAsync(api.checkEmail);
export const addressValidator = createAsync(api.checkAddress);
export const cityValidator = createAsync(api.checkCity);
export const userNameValidator = createAsync(api.checkUsername);
export const fioValidator = createAsync(api.checkFIO);

export const charsAndAdditionalSymbolsValidator = createPattern(
  charsAndAdditionalSymbolsPatternPure
);

export const cpfNumberValidator = createPattern(cpfNumberPatternPure);
export const emailValidator = createPattern(emailPatternPure);
export const ifcCodeValidator = createPattern(ifcCodePatternPure);
export const multiple10Validator = createPattern(multiple10PatternPure);
export const numberFormatValidator = createPattern(numberFormatPatternPure);
export const phoneNumberValidator = createPattern(phoneNumberPatternPure);
export const phoneSpecificFormatValidator = createPattern(
  phoneSpecificFormatValidate
);

export const regExpValidator =
  createPattern<RegExpPatternFunction>(regExpPatternPure);

export const amountValidator = createValidate(amountValidatePure);
export const binCardNumberValidator = createValidate(binCardNumberValidatePure);
export const codeValidator = createValidate(codeValidatePure);
export const compareValidator = createValidate(compareValidatePure);
export const birthDateValidator = createValidate(birthDateValidate);
export const compositeValidator = (params: ValidatorValidate[]) => ({
  validate: () => compositeValidatePure(params)
});

export const creditCardNumberValidator = createValidate(
  creditCardNumberValidatePure
);
export const docRequestedValidator = createValidate(docRequestedValidatePure);
export const notEmptyStringValidator = createValidate(
  notEmptyStringValidatePure
);
export const phoneOnlyNumberValidator = createValidate(
  phoneOnlyNumberValidatePure
);
export const phoneComplexValidation = createValidate(
  phoneComplexValidationPure
);
export const requiredInputSelectValidator = createValidate(
  requiredInputSelectValidatePure
);
export const requiredDateInputValidator = createValidate(
  requiredDateInputValidatorPure
);

export const cardTypeValidator = createVarious(cardTypeVariousPure);
export const luhnValidator = createVarious(luhnVariousPure);
export const maxLengthValidator = createVarious(maxLengthVariousPure);
export const maxValidator = createVarious(maxVariousPure);
export const minLengthValidator = createVarious(minLengthVariousPure);
export const minValidator = createVarious(minVariousPure);
export const passwordValidator = createVarious(passwordVariousPure);
export const requiredValidator = createVarious(requiredVariousPure);
