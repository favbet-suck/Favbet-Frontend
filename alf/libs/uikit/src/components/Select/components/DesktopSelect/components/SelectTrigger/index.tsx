import { FC } from 'react';
import { ELEMENT_NAMES, getPartnerComponent } from '@namespace/themes';
import { SelectTriggerProps } from '../../../../types';
import { SelectTrigger as DefaultSelectTrigger } from './SelectTrigger';

interface SelectTrigger extends SelectTriggerProps {
  isCustomLanguageSelect?: boolean;
  label?: string;
  keepValueDisplay?: boolean;
  onBlur?: () => void;
}

export const SelectTrigger: FC<SelectTrigger> = (props) => {
  const { isCustomLanguageSelect = false, ...restProps } = props;

  if (!isCustomLanguageSelect) {
    return <DefaultSelectTrigger {...restProps} />;
  }

  const Component = getPartnerComponent(
    DefaultSelectTrigger,
    ELEMENT_NAMES.LANGUAGE_SELECT_TRIGGER
  );

  return <Component {...restProps} />;
};
