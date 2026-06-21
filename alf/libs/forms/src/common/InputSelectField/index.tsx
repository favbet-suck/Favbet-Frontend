import { ComponentProps } from 'react';
import SELECT_TYPES from '../../constants/selectTypes';
import SelectField from '../SelectField';

const InputSelectField = (props: ComponentProps<typeof SelectField>) => (
  <SelectField selectType={SELECT_TYPES.WITH_INPUT} {...props} />
);

export default InputSelectField;
