type MinReturn = {
  minLength: {
    value: unknown;
    message: [string, unknown?, ...unknown[]];
  };
};

type Param = {
  withValue?: boolean;
};

export type MinFunction = (
  value: unknown,
  message: string,
  params?: Param[]
) => MinReturn;
