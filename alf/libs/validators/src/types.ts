export type Validator<Return = undefined> = (...params: unknown[]) => Return;

type ValidatorValidateFn = (arg: unknown) => Promise<unknown> | unknown;

export type ValidatorValidate = {
  validate: ValidatorValidateFn;
};
