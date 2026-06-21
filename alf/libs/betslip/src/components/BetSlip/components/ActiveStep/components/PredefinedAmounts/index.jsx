import { useCallback, useMemo, useState } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  FORM_COMPONENTS_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { Icon } from '@namespace/icons2';
import {
  PREDEFINED_AMOUNTS_DEFAULT,
  PREDEFINED_STATES
} from '../../../../../../constants';
import { usePredefinedValues } from '../../../../../../hooks/usePredefinedValues';
import { betslipActions, useBetslipStore } from '../../../../../../store';
import { switchState } from '../../../../../../utils/predefinedAmounts';
import { replaceNumbersForDecimal } from '../../../../../../utils/replaceNumbersForDecimal';
import BetSlipButton from '../../../BetSlipButton';

import styles from './index.module.css';

const PredefinedButtons = ({
  items = [],
  onClick,
  isEditableDefaultPredefinedAmounts,
  disabled
}) => (
  <Box flex="1 0" justify="between">
    {items.map((value, i) => (
      <BetSlipButton
        // eslint-disable-next-line react/no-array-index-key
        key={`${i}${value}`}
        view="system"
        onClick={() => onClick(value)}
        className={clsx(
          styles.button,
          !isEditableDefaultPredefinedAmounts && styles.editableDisabled
        )}
        prefixDataRole="predefined-amount"
        data-role={`btn-${i}`}
        sabled={disabled}
      >
        <AText
          data-role={`betslip-predefined-amount-${value}`}
          className={styles.buttonText}
        >
          {value}
        </AText>
      </BetSlipButton>
    ))}
  </Box>
);

const { SET_STORE_AMOUNT } = betslipActions;

const PredefinedAmounts = ({
  defaultPredefinedAmounts,
  isEditableDefaultPredefinedAmounts = true
}) => {
  const defaultAmounts = isEmpty(defaultPredefinedAmounts)
    ? PREDEFINED_AMOUNTS_DEFAULT
    : defaultPredefinedAmounts;
  const [isEditable, setIsEditable] = useState(false);
  const [values, setValues] = usePredefinedValues(defaultAmounts);
  const formMethods = useFormMethods({
    mode: 'onChange'
  });
  const isValidatingAmount = useBetslipStore('isValidatingAmount');

  const {
    reset,
    getValues,
    formState: { isDirty }
  } = formMethods;

  const clickPredefined = useCallback(
    (value) => {
      logAction(LOG_ACTIONS.PREDEFINED_AMOUNTS, {
        Button: value
      });
      if (!isEditable) {
        SET_STORE_AMOUNT(Number(value));
      }
    },
    [isEditable]
  );

  const transformPredefinedValue = useCallback((inputValue) => {
    const transformedValue = replaceNumbersForDecimal(inputValue);

    if (transformedValue !== undefined && transformedValue[0] !== '.') {
      return transformedValue;
    }

    return undefined;
  }, []);

  const componentsList = useMemo(
    () =>
      defaultAmounts.map((value, i) => ({
        type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
        'data-role': `predefined-amount-input-${i}`,
        name: i.toString(),
        inputType: 'text',
        placeholder: Object.values(values)[i] || value,
        size: 'xs',
        transformValue: transformPredefinedValue,
        classNames: {
          wrapperClassName: styles.inputWrapper,
          inputClassName: styles.input
        }
      })),
    [defaultAmounts, values]
  );

  const state = useMemo(
    () => switchState(isEditable, isDirty),
    [isEditable, isDirty]
  );

  const onSubmit = useCallback(() => {
    logAction(LOG_ACTIONS.PREDEFINED_STATE, {
      ButtonMode: state
    });
    if (state === PREDEFINED_STATES.CLOSE) {
      return setIsEditable(!isEditable);
    }
    const formValues = getValues();
    setIsEditable(!isEditable);
    const newValues = Object.values(formValues).reduce(
      // set only valid values
      (acc, e, i) => (Number(e) > 0 ? { ...acc, [i.toString()]: e } : acc),
      {}
    );
    setValues({
      ...values,
      ...newValues
    });
    return reset({ ...values, ...newValues });
  }, [state, values, getValues, isEditable]);

  return (
    <Box className={styles.container}>
      {isEditable ? (
        <FormBuilder
          wrapperClassName={styles.form}
          formMethods={formMethods}
          components={componentsList}
        />
      ) : (
        <PredefinedButtons
          items={Object.values(values)}
          onClick={clickPredefined}
          isEditableDefaultPredefinedAmounts={
            isEditableDefaultPredefinedAmounts
          }
          disabled={isValidatingAmount}
        />
      )}
      {isEditableDefaultPredefinedAmounts && (
        <Button
          data-role={`predefined-amount-btn-${state}`}
          intent="quaternary"
          actionType="color3"
          iconLeft={
            <Icon
              name={`icons/general/action/${state}`}
              color="betslip_txt_color_4"
              className={styles.submitIcon}
            />
          }
          onClick={onSubmit}
          className={styles.submit}
        />
      )}
    </Box>
  );
};

export default PredefinedAmounts;
