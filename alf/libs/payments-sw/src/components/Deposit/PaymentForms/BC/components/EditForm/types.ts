export type EditFormDefaultValues = {
  description: string;
  cardMask: string;
  expiryDate: string | null;
  cardHolderName?: string;
};

export type OnSubmitData = {
  amount: number;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  description: string;
  cardHolderName?: string;
};

export type EditFormProps = {
  isHolderNameRequired?: boolean;
  shouldValidateOnOpen?: boolean;
  isCreatingTransaction: boolean;
  defaultValues: EditFormDefaultValues;
  handleSubmit: (data: OnSubmitData) => void;
  hideModal?: () => void;
};
