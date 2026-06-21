import { TextField, TextFieldProps } from '@mui/material';

export const DatePickerTextField = (props: TextFieldProps) => {
  const { currentValue, ...restProps } = props as TextFieldProps & {
    currentValue?: string | null;
  };

  return (
    <TextField variant="standard" {...restProps} value={currentValue || ''} />
  );
};
