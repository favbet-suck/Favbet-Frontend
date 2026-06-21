type MaxLengthReturn = {
  maxLength: {
    value: unknown;
    message: [string, unknown];
  };
};

export type MaxLengthFunction = (
  value: unknown,
  message: string
) => MaxLengthReturn;
