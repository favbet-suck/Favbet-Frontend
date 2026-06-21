import { Validator } from '../../types';

type FormValidationValidator = Validator<Record<string, unknown>>;

type FormValidationMapValueComposite = (
  ...params: unknown[]
) => Record<string, FormValidationValidator>;

export type FormValidationMapValue =
  | FormValidationMapValueComposite
  | FormValidationValidator;

export type FormValidationMapValueReturn =
  | ReturnType<FormValidationMapValueComposite>
  | ReturnType<FormValidationValidator>;

export type CreateValidationRulesReturn = Record<string, unknown>;

type ValidatorObject = {
  type: string;
  parameters: unknown[];
};

type ValidatorType = string | ValidatorObject;

export type FormValidationMap = {
  [key: string]: FormValidationMapValue;
};

export type CreateValidationRulesType = ValidatorType | ValidatorType[];

export type CreateValidationRulesArgTypes = CreateValidationRulesType[];
