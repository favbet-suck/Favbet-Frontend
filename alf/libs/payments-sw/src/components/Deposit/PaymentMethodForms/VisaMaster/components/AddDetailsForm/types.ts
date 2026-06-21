export type AddDetailsFormDefaultValues = {
  amount: number;
  cardMask: string;
};

export type OnSubmitData = {
  amount: number;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  description: string;
};

export type AddDetailsFormProps = {
  isCreatingTransaction: boolean;
  defaultValues: AddDetailsFormDefaultValues;
  handleSubmit: (data: OnSubmitData) => void;
  hideModal?: () => void;
};
