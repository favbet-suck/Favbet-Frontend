import { BaseCheckbox } from '@alf/uikit';
import CheckedIcon from './img/checked-checkbox.svg';
import UncheckedIcon from './img/un-checked-checkbox.svg';

export const Checkbox = (props) => (
  <BaseCheckbox
    {...props}
    checkedIcon={CheckedIcon}
    uncheckedIcon={UncheckedIcon}
  />
);
