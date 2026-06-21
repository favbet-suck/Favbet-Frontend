import { FormMethods } from '../../../../../../types/formMethods';

export type AddIbanFormDefaultValues = {
  amount: string;
};

export type OnSubmitData = {
  amount: string;
  password?: string;
  iban?: string;
  taxId?: string;
  name?: string;
  token?: string;
};

export type AddIbanFormProps = {
  isCreatingTransaction: boolean;
  defaultValues: AddIbanFormDefaultValues;
  handleSubmit: (data: OnSubmitData, methods: FormMethods) => Promise<void>;
  hideModal?: () => void;
};
