import { Dispatch, MutableRefObject } from 'react';
import { ELEMENT_NAMES, getPartnerComponent } from '@namespace/themes';
import { SELECT_TYPE } from '../../../../../../constants';
import { IntentType, Option, SelectContentSize } from '../../../../types';
import { SelectContent as DefaultSelectContent } from './SelectContent';

interface CustomSelectContentProps {
  isCustomLanguageSelect?: boolean;
  value?: Option['value'];
  options?: Option[];
  size?: SelectContentSize;
  onClick: (option: Option) => void;
  onClose?: () => void;
  additionSelectContentStyle?: string;
  additionSelectTitleStyle?: string;
  additionSelectOptionStyle?: {
    item?: string;
    active?: string;
    activeTitle?: string;
  };
  intentType?: IntentType;
  selectType?: typeof SELECT_TYPE.ADDITIONAL;
  hasCheck?: boolean;
  emptyText?: string;
  setIsOpen: (open: boolean) => void;
  setSearchValue?: (value: string) => void;
  inputRef?: MutableRefObject<HTMLInputElement | null>;
  selectedItem: number;
  setSelectedItem: (index: number) => void;
  'data-role'?: string;
  hasIcon?: boolean;
  setCurrentValue?: Dispatch<React.SetStateAction<string>>;
  searchValue?: string;
  isOpen?: boolean;
  isRegularHover?: boolean;
  dataTestId?: string;
}

export const SelectContent = ({
  isCustomLanguageSelect = false,
  ...restProps
}: CustomSelectContentProps) => {
  if (!isCustomLanguageSelect) {
    return <DefaultSelectContent {...restProps} />;
  }

  const Component = getPartnerComponent(
    DefaultSelectContent,
    ELEMENT_NAMES.LANGUAGE_SELECT_CONTENT
  );

  return <Component {...restProps} />;
};
