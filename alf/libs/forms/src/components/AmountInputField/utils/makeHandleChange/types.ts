export type MakeHandleChangeParams = {
  truncateAfterAmount?: number;
  formatAmount: (value: string, options: { allowNull?: boolean }) => string;
  formatRules: { allowNull?: boolean };
  onlyIntegers?: boolean;
  formatInputToInteger: (value: string) => string;
  onChange: (value: unknown) => void;
  customHandleChange: (e: React.ChangeEvent<HTMLInputElement>) => unknown;
};
