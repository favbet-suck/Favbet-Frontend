export type AsyncValidatorValidate<V = unknown> = (
  value: V
) => Promise<unknown>;

export type Validate = {
  validate: AsyncValidatorValidate;
};
