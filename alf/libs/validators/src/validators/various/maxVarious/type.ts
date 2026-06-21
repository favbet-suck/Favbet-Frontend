type MaxReturn = {
  max: {
    value: unknown;
    message: [string, unknown?, ...unknown[]];
  };
};

type Param = {
  withValue?: boolean;
};

export type MaxFunction = (
  value: unknown,
  message: string,
  params: Param[]
) => MaxReturn;
