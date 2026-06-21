import { FieldValues, UseFormSetError, UseFormWatch } from 'react-hook-form';

export type UseTrackForTermsFieldsParams = {
  watch: UseFormWatch<FieldValues>;
  setFormErrors: (params: {
    errors: {
      key: string;
      error: boolean;
      message: string;
    }[];
    setError: UseFormSetError<FieldValues>;
  }) => void;
  setError: UseFormSetError<FieldValues>;
};
