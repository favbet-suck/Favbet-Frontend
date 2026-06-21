import { FORM_COMPONENTS_TYPES } from '../../constants';

type FormComponent = {
  type: string;
  [key: string]: unknown;
};

type AddGlobalErrorComponentOptions = {
  placeErrorAfterSubmit?: boolean;
  clearOnlyGlobalError?: boolean;
};

const addGlobalErrorComponent = (
  components: FormComponent[],
  {
    placeErrorAfterSubmit,
    clearOnlyGlobalError
  }: AddGlobalErrorComponentOptions = {}
) => {
  const newComponents = [...components];
  const submitButtonIndex = components.findIndex(
    (item) => item.type === FORM_COMPONENTS_TYPES.SUBMIT_BUTTON
  );
  const isGlobalErrorExist = components.some(
    (item) => item.type === FORM_COMPONENTS_TYPES.GLOBAL_ERROR
  );

  if (!isGlobalErrorExist && submitButtonIndex !== -1) {
    const errorPlaceIndex = placeErrorAfterSubmit
      ? submitButtonIndex + 1
      : submitButtonIndex;

    newComponents.splice(errorPlaceIndex, 0, {
      type: FORM_COMPONENTS_TYPES.GLOBAL_ERROR,
      clearOnlyGlobalError
    });
  }
  return newComponents;
};

export default addGlobalErrorComponent;
