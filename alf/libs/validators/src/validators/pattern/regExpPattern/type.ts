export type Pattern = {
  value: RegExp;
  message: string;
};

export type PatternFunction = (regExp: RegExp, message: string) => Pattern;

export type CustomPatternFunction = (
  regExp: RegExp,
  message: string
) => {
  value: RegExp;
  message: string;
};
