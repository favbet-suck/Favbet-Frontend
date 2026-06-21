type RoundDetails<T> = {
  groups?: T[];
};

export const getRoundDetails = <T>(data?: RoundDetails<T>): T[] | undefined =>
  data?.groups ? data.groups.map((item) => item) : undefined;
