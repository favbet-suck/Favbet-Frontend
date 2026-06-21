import {
  ChangeEvent,
  FC,
  KeyboardEvent,
  MouseEvent,
  useCallback,
  useEffect,
  useState
} from 'react';
import clsx from 'clsx';
import { isEqual } from 'lodash-es';
import type { FlagCountryISO } from '@namespace/flags-icons/types';
import { Flag, Icon } from '@namespace/icons2';
import { Box } from '../Box';
import { Input } from '../Input';
import { Popover } from '../Popover';
import { CodesList } from './components/CodesList';
import usePhoneMask from './hooks/usePhoneMask';
import { useSyncPhoneValue } from './hooks/useSyncPhoneValue';
import getCountriesByPhoneCode from './utils/getCountriesByPhoneCode';
import { CountryCode, PhoneCode, PhoneValue } from './types';

import styles from './index.module.css';

interface PhoneProps {
  onChange?: (value: PhoneValue) => void;
  onBlur?: (value: PhoneValue) => void;
  value: PhoneValue;
  phoneCodes?: PhoneCode[];
  disabled?: boolean;
  size?: 's' | 'm';
  'data-role'?: string;
  intent?: 'error' | 'success' | 'default';
  defaultCountry?: string;
  maskChar?: string;
  preventOnChangeValidating?: boolean;
}

export const Phone: FC<PhoneProps> = ({
  onChange: setValue,
  onBlur = () => {},
  value: phoneValue,
  phoneCodes = [],
  disabled = false,
  size = 'm',
  'data-role': dataRole = '',
  intent = 'default',
  defaultCountry = '',
  maskChar = '_',
  preventOnChangeValidating = false,
  ...props
}) => {
  const [filteredCodes, setFilteredCodes] = useState<PhoneCode[]>([]);
  const [showFilter, setShowFilter] = useState(false);
  const [value, onChange] = useState<PhoneValue>({
    ...phoneValue,
    isoCode:
      phoneCodes.find((item) => item.phoneCode === phoneValue.code)?.iso1Code ||
      ''
  });

  const [mask, setCountryCode] = usePhoneMask();
  const allowedDigitCount = ((mask && mask.match(/\d/g)) || []).length;
  const isCompletePhoneNumber = value.number.length === allowedDigitCount;
  const isValueReadyForUpdate = preventOnChangeValidating
    ? isCompletePhoneNumber
    : true;

  useSyncPhoneValue(value, phoneValue, onChange);

  const handleBlur = useCallback(() => onBlur(value), [onBlur, value]);

  const handleChangeNumber = useCallback(
    (number: string) =>
      onChange({ ...value, number: number.replace(/[^0-9]/g, '') }),
    [onChange, value]
  );

  const handleChangeCode = useCallback(
    (initCode: string, isoCode?: string) => {
      const code = initCode.replace(/^\+\s?/, '');
      const newIsoCode =
        isoCode || phoneCodes.find((item) => item.phoneCode === code)?.iso1Code;
      onChange({
        ...value,
        code,
        isoCode: newIsoCode || value.isoCode
      });
      if (newIsoCode) {
        setCountryCode?.(newIsoCode as CountryCode);
      }
    },
    [phoneCodes, onChange, value, setCountryCode]
  );

  useEffect(() => {
    if (defaultCountry && phoneCodes.length && !value.code) {
      const phoneCode = phoneCodes.find(
        (item) => item.iso1Code === defaultCountry
      );
      const initialCode = phoneCode?.phoneCode || phoneCodes[0]?.phoneCode;
      if (initialCode) {
        handleChangeCode(initialCode);
      }
    }
  }, [defaultCountry, handleChangeCode, phoneCodes, value.code]);

  useEffect(() => {
    if (
      !isEqual(phoneValue, value) &&
      value.number &&
      value.code &&
      isValueReadyForUpdate
    ) {
      setValue?.(value);
    }
  }, [
    isCompletePhoneNumber,
    isValueReadyForUpdate,
    phoneValue,
    setValue,
    value
  ]);

  const filterCodes = useCallback(
    (code = '') =>
      setFilteredCodes(
        getCountriesByPhoneCode(
          phoneCodes,
          code.replace(/^\+\s?/, '')
        ) as PhoneCode[]
      ),
    [setFilteredCodes, phoneCodes]
  );

  const onKeyDown = useCallback(
    (e: KeyboardEvent) => showFilter && e.key === 'Tab' && setShowFilter(false),
    [showFilter]
  );

  const onInputClick = useCallback(
    (val: boolean) => {
      setShowFilter(val);
      filterCodes();
    },
    [filterCodes]
  );

  const onCountryInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      filterCodes(e.target.value);
      handleChangeCode(e.target.value);
    },
    [handleChangeCode, filterCodes]
  );

  const onNumberInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => handleChangeNumber(e.target.value),
    [handleChangeNumber]
  );

  return (
    <Box
      direction="column"
      onKeyDown={onKeyDown}
      className={clsx([
        styles.general,
        styles[intent],
        { [styles.disabled]: disabled }
      ])}
      data-role={dataRole}
    >
      <Popover
        trigger={
          <Box className={clsx([styles.triggerWrapper, size && styles[size]])}>
            <Box
              align="center"
              onClick={() => onInputClick(true)}
              className={styles.code}
              data-role={`${dataRole}-phone-code`}
            >
              {value.isoCode && (
                <Flag
                  className={styles.icon}
                  size="s"
                  iso={value.isoCode as FlagCountryISO}
                />
              )}
              <Input
                type="tel"
                name="code"
                className={styles.inputCode}
                onChange={onCountryInputChange}
                onBlur={handleBlur}
                value={`+ ${value.code || ''}`}
                maxLength={6}
                min={0}
                size={size}
                disabled={disabled}
                autocomplete="nope"
                {...props}
              />
              <Icon
                name="icons/general/nav/dropdown_down"
                className={clsx(styles.arrowDown, showFilter && styles.arrowUp)}
                onClick={(e: MouseEvent) => {
                  if (showFilter) {
                    e.stopPropagation();
                    onInputClick(false);
                  }
                }}
              />
            </Box>
            <Box
              flexBasis="80%"
              onClick={() => onInputClick(false)}
              data-role={`${dataRole}-phone-number`}
            >
              <Input
                type="tel"
                className={styles.inputNumber}
                name="number"
                onBlur={handleBlur}
                onChange={onNumberInputChange}
                value={value.number}
                disabled={disabled}
                mask={mask?.toString()}
                size={size}
                maskChar={maskChar}
                autocomplete="nope"
                {...props}
              />
            </Box>
          </Box>
        }
        Content={() =>
          filteredCodes.length > 0 ? (
            <CodesList
              codes={filteredCodes.map((code) => ({
                ...code,
                countryName: code.countryName
              }))}
              handleChangeCode={handleChangeCode}
              setShow={setShowFilter}
              value={{
                code: value.code || '',
                isoCode: value.isoCode || ''
              }}
              size={size}
            />
          ) : null
        }
        classNames={{
          contentClass: styles.contentClass
        }}
        setIsOpenExternal={setShowFilter}
        isOpenExternal={showFilter}
        disabledToggleInWrapper={true}
      />
    </Box>
  );
};
