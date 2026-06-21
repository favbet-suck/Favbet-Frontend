export type Pattern = {
  value: RegExp;
  message: string;
};

export type PatternFunction = (message?: string) => Pattern;
