type Selection = {
  start: number;
  end: number;
};

export type MaskedInputState = {
  value: string;
  selection: Selection | null;
};
