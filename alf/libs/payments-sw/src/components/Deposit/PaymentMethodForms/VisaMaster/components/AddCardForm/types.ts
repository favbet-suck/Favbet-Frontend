export type AddCardFormDefaultValues = {
  amount: number;
};

export type OnSubmitData = {
  amount: number;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  description: string;
};

export type AddCardFormProps = {
  isHolderNameRequired?: boolean;
  isCreatingTransaction: boolean;
  defaultValues: AddCardFormDefaultValues;
  handleSubmit: (data: OnSubmitData) => void;
  hideModal?: () => void;
};
