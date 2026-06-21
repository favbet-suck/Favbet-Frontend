type RuleFunction = (value: string, ...args: unknown[]) => boolean;

export type Rule = RegExp | string | boolean | string[] | RuleFunction;
