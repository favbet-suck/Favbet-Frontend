import {
  ChangeEvent,
  cloneElement,
  FC,
  KeyboardEvent,
  ReactElement,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import clsx from 'clsx';
import type { FlagCountryISO } from '@namespace/flags-icons/types';
import { Flag, Icon } from '@namespace/icons2';
import { ELEMENT_NAMES, getPartnerComponent } from '@namespace/themes';
import { Box } from '../Box';
import { Input } from '../Input';
import { Popover } from '../Popover';
import { SelectContent } from '../Select/components/DesktopSelect/components/SelectContent';
import { Option } from '../Select/types';
import { useValueReset } from './hooks/useValueReset';
import { PhoneValue } from './types';
import {
  createValue as createValueUtil,
  extractNumber,
  filterByCountryOrCode,
  getCountryByPhoneNumber,
  getMaskByIsoCode,
  getPhoneLength,
  withPlusPrefix
} from './utils';

import styles from './index.module.css';

const MINIMAL_FILTERED_ITEMS_COUNT = 3;
const PHONE_CODE_PLUS_SIGN_LENGTH = 1;

interface CodesListProps {
  size?: 's' | 'm';
  placeholderText?: string;
  text?: string;
}

interface CodeItem extends Option {
  countryName: string;
  phoneCode: string;
  iso1Code: string;
}

interface PhoneSearchProps {
  onChange?: (value: PhoneValue) => void;
  onBlur?: (e?: React.FocusEvent<HTMLElement>) => void;
  onKeyDown?: (e?: KeyboardEvent) => void;
  value?: PhoneValue;
  codesListItems?: CodeItem[];
  codesListProps?: CodesListProps;
  disabled?: boolean;
  'data-role'?: string;
  intent?: 'error' | 'success' | 'default';
  inputSize?: 's' | 'm';
  bottomElement?: ReactNode;
  isFullFieldBorder?: boolean;
  isNeedSearchBorder?: boolean;
  disableFlagsSelection?: boolean;
  isNeedContentBorder?: boolean;
  minNumberLength?: number;
  defaultCountry?: string;
  validator?: (value: number | string) => boolean;
  classNames?: {
    iconContainerClassName?: string;
  };
  isShowPhoneMask?: boolean;
  isAutoFocus?: boolean;
  withCountrySelect?: boolean;
  noSuccessIntent?: boolean;
  forceShowErrorIntent?: boolean;
}

type InputRef = HTMLInputElement & {
  getInputDOMNode?: () => HTMLInputElement;
  element?: HTMLInputElement;
};

const EMPTY_FUNC = () => {};

export const PhoneSearch: FC<PhoneSearchProps> = getPartnerComponent(
  ({
    value: valueProp = { number: '', isoCode: '' },
    onChange = EMPTY_FUNC,
    onBlur,
    onKeyDown,
    disabled = false,
    codesListItems = [],
    codesListProps = { size: 's', placeholderText: '', text: '' },
    minNumberLength = 0,
    'data-role': dataRole = '',
    intent: intentProp = 'default',
    inputSize = 'm',
    bottomElement = null,
    isFullFieldBorder = false,
    isNeedSearchBorder = true,
    disableFlagsSelection: disableFlagsSelectionProp = false,
    isNeedContentBorder = false,
    validator,
    classNames = {},
    isShowPhoneMask = true,
    isAutoFocus = false,
    withCountrySelect = true,
    noSuccessIntent = false,
    forceShowErrorIntent = false,
    ...rest
  }) => {
    const intent =
      intentProp === 'success' && noSuccessIntent ? 'default' : intentProp;

    const { iconContainerClassName = '' } = classNames;
    const [showFilter, setShowFilter] = useState(false);
    const [filterValue, setFilterValue] = useState('');
    const [currentValue, setCurrentValue] = useState('');
    const [selectedItem, setSelectedItem] = useState(-1);
    const [isDirty, setIsDirty] = useState(false);

    const code = valueProp.number.slice(0, 3);
    const codesListItemsExists = Boolean(codesListItems.length);
    const inputRef = useRef<InputRef | null>(null);
    const isPhoneCodeLoaded = Boolean(
      withPlusPrefix(valueProp.number).length > PHONE_CODE_PLUS_SIGN_LENGTH
    );

    const countryData = useMemo(() => {
      return (
        getCountryByPhoneNumber(codesListItems, code) || {
          phoneCode: '',
          iso1Code: ''
        }
      );
    }, [code, codesListItems]);

    const mask = useMemo(
      () => (isShowPhoneMask ? getMaskByIsoCode(valueProp.isoCode) : ''),
      [valueProp.isoCode]
    );

    const filteredCodes = useMemo(() => {
      const filteredItems = codesListItems.filter(
        filterByCountryOrCode(filterValue)
      );
      filteredItems.sort(
        (a: { countryName: string }, b: { countryName: string }) =>
          a.countryName.localeCompare(b.countryName)
      );
      return filteredItems;
    }, [filterValue, codesListItems]);

    const createValue = useMemo(
      () => createValueUtil({ valueProp, codesListItems }),
      [valueProp, codesListItems]
    );

    const disableFlagsSelection =
      !withCountrySelect || disableFlagsSelectionProp;

    useValueReset({
      makeValue: createValue,
      onChange,
      valueProp,
      codesListItemsExists
    });

    useValueReset({
      makeValue: createValue,
      onChange,
      valueProp,
      codesListItemsExists
    });

    useEffect(() => {
      if (isPhoneCodeLoaded && isAutoFocus) {
        const node =
          inputRef?.current?.getInputDOMNode?.() || inputRef?.current?.element;
        node?.focus();
      }
    }, [isPhoneCodeLoaded]);

    const handleKeyDown = useCallback(
      (e: KeyboardEvent) => {
        onKeyDown?.(e);

        setIsDirty(true);
        if (showFilter && e.key === 'Tab') {
          setShowFilter(false);
        }
      },
      [showFilter]
    );

    const handleFlagClick = useCallback(() => {
      if (disableFlagsSelection) {
        return;
      }

      setShowFilter((prev) => !prev);
    }, [setShowFilter, disableFlagsSelection]);

    const handleNumberChange = useCallback(
      (e: ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        if (value.length < minNumberLength) {
          return;
        }

        const extractedNumber = extractNumber(value);
        if (extractedNumber !== valueProp.number) {
          onChange?.(createValue(extractedNumber, valueProp.isoCode));
        }
      },
      [
        onChange,
        createValue,
        minNumberLength,
        valueProp.number,
        valueProp.isoCode
      ]
    );

    const closePopover = useCallback(() => {
      setFilterValue('');
      setShowFilter(false);
    }, []);

    const handlePopoverClose = useCallback(() => {
      closePopover();
    }, [closePopover]);

    const handleISOCodeChange = useCallback(
      (option: unknown) => {
        const { iso1Code } = option as CodeItem;
        onChange?.(createValue(null, iso1Code));
      },
      [onChange, createValue]
    );

    const handleNumberInputClick = useCallback(() => {
      setIsDirty(true);
      if (showFilter) {
        closePopover();
      }
    }, [closePopover, showFilter]);

    const maxLength = useMemo(() => {
      return getMaskByIsoCode(valueProp.isoCode)
        ? undefined
        : getPhoneLength(valueProp.isoCode, countryData.phoneCode);
    }, [valueProp.isoCode, countryData.phoneCode]);

    const wrapperClasses = [styles.general];
    if (isDirty || (forceShowErrorIntent && intent === 'error')) {
      wrapperClasses.push(styles[intent]);
    }

    const displaySearchInput =
      filteredCodes.length >= MINIMAL_FILTERED_ITEMS_COUNT ||
      Boolean(currentValue);

    const handleFilter = useCallback((event: ChangeEvent<HTMLInputElement>) => {
      setCurrentValue(event.target.value);
      setTimeout(() => {
        setFilterValue(event.target.value);
      });
    }, []);

    return (
      <Box direction="column" onKeyDown={handleKeyDown} data-role={dataRole}>
        <Popover
          trigger={
            <Box
              gap="s"
              className={clsx([
                styles.general,
                styles[inputSize],
                {
                  [styles[intent]]: isDirty,
                  [styles.disabled]: disabled,
                  [styles.fullBorder]: isFullFieldBorder
                }
              ])}
              data-role={dataRole && `${dataRole}-phone-input`}
            >
              <Box
                align="center"
                onClick={handleFlagClick}
                className={clsx([
                  styles.flagWrapper,
                  iconContainerClassName,
                  (disabled || !withCountrySelect) && styles.disabled
                ])}
                data-role={dataRole && `${dataRole}-flag`}
              >
                <Box className={styles.flagContainer}>
                  {valueProp.isoCode && (
                    <Flag
                      data-testid="flag"
                      data-role="phone-search-flag"
                      className={styles.icon}
                      size="s"
                      iso={valueProp.isoCode as FlagCountryISO}
                    />
                  )}
                </Box>

                {withCountrySelect && (
                  <Icon
                    size="xs"
                    name="icons/general/nav/dropdown_down"
                    color={disabled ? 'input_txt_placeholder' : 'input_txt'}
                    className={clsx(
                      styles.arrowDown,
                      disabled && styles.disabled,
                      showFilter && styles.arrowUp
                    )}
                  />
                )}
              </Box>

              <Input
                data-role={`${dataRole}-phone-number`}
                type="tel"
                name="number"
                intent="ghost"
                className={styles.phoneInput}
                onChange={handleNumberChange}
                onClick={handleNumberInputClick}
                value={withPlusPrefix(valueProp.number)}
                onBlur={onBlur}
                min={0}
                maxLength={maxLength}
                mask={mask}
                size={inputSize}
                autocomplete="nope"
                disabled={disabled}
                isDisabledBottomElement={true}
                inputRef={inputRef}
                validator={validator}
                {...rest}
              />
            </Box>
          }
          content={
            <>
              {displaySearchInput && (
                <Box
                  align="center"
                  className={clsx([
                    styles.countryCodeInput,
                    !isNeedSearchBorder && styles.noBorder,
                    isNeedContentBorder && styles.noRoundedInput
                  ])}
                >
                  <Icon
                    className={styles.searchIcon}
                    size="s"
                    name="icons/general/action/search"
                  />
                  <Input
                    type="text"
                    intent="ghost"
                    name="codeSearchInput"
                    className={styles.inputPlaceholder}
                    onChange={handleFilter}
                    placeholder={codesListProps?.placeholderText}
                    value={currentValue}
                    maxLength={50}
                    min={0}
                    size={inputSize}
                    autocomplete="nope"
                  />
                </Box>
              )}
              <SelectContent
                data-role={dataRole}
                options={filteredCodes}
                onClick={handleISOCodeChange}
                value={valueProp.isoCode}
                setIsOpen={setShowFilter}
                setCurrentValue={setFilterValue}
                hasCheck={true}
                emptyText={codesListProps.text}
                selectedItem={selectedItem}
                setSelectedItem={setSelectedItem}
                additionSelectContentStyle={styles.select}
                size="s"
              />
            </>
          }
          classNames={{
            contentClass: clsx([
              styles.contentClass,
              styles[inputSize],
              isNeedContentBorder && styles.contentBorder
            ])
          }}
          setIsOpenExternal={handlePopoverClose}
          isOpenExternal={showFilter}
          disabledToggleInWrapper={true}
        />
        {bottomElement &&
          !showFilter &&
          cloneElement(bottomElement as ReactElement<{ className: string }>, {
            className: styles.borderBottomCustom
          })}
      </Box>
    );
  },
  ELEMENT_NAMES.PHONE_SEARCH
);
