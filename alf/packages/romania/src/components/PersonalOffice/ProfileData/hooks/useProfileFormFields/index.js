import { PepInfoLabel } from '@namespace/account';
import { FORM_COMPONENTS_TYPES, FORM_VALIDATION_TYPES } from '@namespace/forms';

import styles from '../../index.module.css';

const useProfileFormFields = ({
  isInitPepChecked,
  isFetching,
  isCurrentPepChecked,
  pepOptions,
  pepGroundValue,
  pepPositionValue
}) => {
  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      classNames: { wrapperClassName: `${styles.fieldWrap}` },
      className: styles.fieldWrap,
      name: 'pep',
      label: 'personalOffice.profile.data.publicFigure',
      size: 'm',
      disabled: isInitPepChecked
    },
    {
      type: FORM_COMPONENTS_TYPES.INFO_MESSAGE,
      key: 'field-info-message-2',
      label: <PepInfoLabel />,
      icon: 'info',
      classNames: {
        wrapperClassName: styles.pepFieldWrap
      }
    }
  ];

  if (!isInitPepChecked && isCurrentPepChecked) {
    const pepFields = [
      {
        type: FORM_COMPONENTS_TYPES.SELECT,
        name: 'pepGround',
        placeholder: 'personalOffice.profile.data.placeholder.pepGround',
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
        classNames: {
          containerClassName: styles.pepFieldWrap
        },
        options: pepOptions,
        disabled: isInitPepChecked
      },
      {
        type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
        name: 'pepPosition',
        key: !isInitPepChecked
          ? 'pepPosition-available'
          : 'pepPosition-disabled',
        placeholder: 'personalOffice.profile.data.placeholder.pepPosition',
        validationTypes: [
          FORM_VALIDATION_TYPES.REQUIRED,
          {
            type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
            parameters: [256]
          }
        ],
        classNames: {
          wrapperClassName: styles.pepFieldWrap
        },
        disabled: isInitPepChecked || !pepGroundValue,
        isClearErrorsOnChange: true
      }
    ];

    componentsList.push(...pepFields);
  }

  if (!isInitPepChecked && isCurrentPepChecked) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.profile.data.save',
      classNames: {
        className: styles.saveBtn
      },
      disabled: isFetching || !pepGroundValue || !pepPositionValue
    });
  }

  return componentsList;
};

export default useProfileFormFields;
