import { PREDEFINED_STATES } from '../../constants';

export const switchState = (isEditable, isDirty) => {
  if (isEditable) {
    if (isDirty) {
      return PREDEFINED_STATES.DONE;
    }
    return PREDEFINED_STATES.CLOSE;
  }
  return PREDEFINED_STATES.EDIT;
};
