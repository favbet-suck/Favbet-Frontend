import { useFormContext } from 'react-hook-form';
import { isFunction, noop } from 'lodash-es';
import { type Option } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import SelectField from '../../common/SelectField';

import styles from './index.module.css';

type CardSelectProps = {
  name: string;
  options?: Array<Option & { [key: string]: unknown }>;
  customSelectHandler?: (data: unknown, onAddCard: () => void) => void;
  onChange?: (value: string | number | null) => void;
  onAddCardHandler?: (data: Record<string, unknown>) => void;
  dependedOnFieldName: string;
  resetFieldsOnSelect?: string[];
  icon?: string;
  iconColor?: string;
  addCardOptionTitle?: string;
  [key: string]: unknown;
};

const CardSelect = ({
  name,
  options: optionList = [],
  customSelectHandler: onSelectOption,
  onChange = noop,
  onAddCardHandler,
  dependedOnFieldName,
  resetFieldsOnSelect = [],
  icon,
  iconColor,
  addCardOptionTitle = 'personaloffice.balance.add.card',
  ...props
}: CardSelectProps) => {
  const { t } = useI18n();

  const methods = useFormContext();
  const { watch, resetField } = methods;
  const fieldWatched = watch(dependedOnFieldName);

  const onAddCard = () =>
    isFunction(onAddCardHandler) &&
    onAddCardHandler({ [dependedOnFieldName]: fieldWatched });
  const customSelectHandler = () => (data: unknown) => {
    if (resetFieldsOnSelect.length) {
      for (const field of resetFieldsOnSelect) {
        resetField(field);
      }
    }
    return isFunction(onSelectOption) && onSelectOption(data, onAddCard);
  };
  const addCardOption = {
    value: t(addCardOptionTitle),
    title: t(addCardOptionTitle),
    iconElement: (
      <Icon
        className={styles.dropdownIcon}
        name={icon || 'icons/general/action/create'}
        size="s"
        {...(iconColor ? { color: iconColor } : {})}
      />
    ),
    'data-role': 'add-new-card'
  };

  const options = isFunction(onAddCardHandler)
    ? [...optionList, addCardOption]
    : optionList;

  return (
    <SelectField
      name={name}
      options={options}
      customSelectHandler={onSelectOption && customSelectHandler()}
      enableInstantFieldValidation={true}
      onChange={onChange}
      data-role="card-select"
      renderContentInPortal={true}
      {...props}
    />
  );
};

export default CardSelect;
