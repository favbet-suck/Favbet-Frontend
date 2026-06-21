import {
  ChangeEvent,
  cloneElement,
  FC,
  useCallback,
  useMemo,
  useState
} from 'react';
import clsx from 'clsx';
import {
  assoc,
  map,
  pipe,
  propSatisfies,
  startsWith,
  toLower,
  unless
} from 'ramda';
import { Popover } from '../../../Popover';
import { getTrigger } from '../../triggers';
import { MultiSelectDesktopProps, MultiSelectTriggerProps } from '../../types';
import { MultiSelectContent } from './components/MultiSelectContent';

import styles from './index.module.css';

export const MultiSelectDesktop: FC<MultiSelectDesktopProps> = ({
  t,
  options,
  groupBy,
  groupsData,
  onChange,
  value,
  title,
  disabled,
  placeholder,
  searchPlaceholder,
  kind,
  size,
  intent,
  hasSearch,
  isInlineSearch,
  className,
  classNames,
  style,
  customTrigger,
  showSelectAll,
  'data-role': dataRole,
  haveToCloseOutsideClick,
  intentType,
  isExpandable,
  isOpenExternal,
  setIsOpenExternal
}) => {
  const [searchValue, setSearchValue] = useState('');
  const [isOpenLocal, setIsOpenLocal] = useState(false);

  const isOpen = isOpenExternal ?? isOpenLocal;
  const setIsOpen = setIsOpenExternal ?? setIsOpenLocal;

  const handleOpen = useCallback(
    (open: boolean): void => {
      if (disabled) {
        return;
      }

      setSearchValue('');
      setIsOpen(open);
    },
    [disabled, setIsOpen]
  );

  const markedOptions = useMemo(() => {
    if (!hasSearch) {
      return options;
    }

    const lowerSearchValue = searchValue.toLowerCase();
    const startsWithSearchValue = pipe(toLower, startsWith(lowerSearchValue));

    return map(
      unless(
        propSatisfies(startsWithSearchValue, 'title'),
        assoc('hidden', true)
      )
    )(options);
  }, [hasSearch, options, searchValue]);

  const onSearchValueChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setSearchValue(e.target.value);
    },
    []
  );

  const triggerProps: MultiSelectTriggerProps = {
    options,
    value,
    disabled,
    placeholder,
    title,
    size,
    intent,
    hasSearch,
    isInlineSearch,
    searchValue,
    onSearchValueChange,
    className: classNames?.trigger,
    intentType,
    isOpen
  };

  const Trigger = getTrigger(kind);

  return (
    <div
      className={clsx(styles.root, className)}
      style={style}
      data-role={dataRole}
    >
      <Popover
        trigger={
          customTrigger ? (
            cloneElement(customTrigger, triggerProps)
          ) : (
            <Trigger {...triggerProps} />
          )
        }
        content={
          <MultiSelectContent
            t={t}
            options={markedOptions}
            groupBy={groupBy}
            groupsData={groupsData}
            value={value}
            onChange={onChange}
            searchPlaceholder={searchPlaceholder}
            size={size}
            hasSearch={hasSearch}
            isInlineSearch={isInlineSearch}
            searchValue={searchValue}
            onSearchValueChange={onSearchValueChange}
            className={classNames?.content}
            classNames={classNames}
            showSelectAll={showSelectAll}
            data-role={dataRole}
            intentType={intentType}
          />
        }
        classNames={{
          contentClass: styles.contentClass
        }}
        haveToCloseOutsideClick={haveToCloseOutsideClick}
        setIsOpenExternal={handleOpen}
        isOpenExternal={isOpen}
        isExpandable={isExpandable}
      />
    </div>
  );
};
