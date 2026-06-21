import {
  cloneElement,
  FC,
  isValidElement,
  ReactElement,
  ReactNode,
  useCallback,
  useRef,
  useState
} from 'react';
import { Box } from '../Box';
import { Popover } from '../Popover';
import { Input } from './components/Input';

import styles from './index.module.css';

const MIN_QUERY_LENGTH = 3;

interface ClassNames {
  wrapperClass?: string;
  expandedWrapperClass?: string;
  resultsClass?: string;
}

export interface SearchProps {
  query: string;
  setQuery: (value: string) => void;
  onSelect?: (value: string) => void;
  onInputChange?: (value: string) => void;
  result?: ReactNode;
  isAutofocus?: boolean;
  isExpandable?: boolean;
  classNames?: ClassNames;
  placeholder?: string;
  haveToCloseOutsideClick?: boolean;
  minQueryLength?: number;
  'data-role'?: string;
  disabled?: boolean;
  usePopover?: boolean;
}

export const Search: FC<SearchProps> = ({
  query,
  setQuery,
  onSelect = () => {},
  onInputChange = () => {},
  result,
  isAutofocus = false,
  isExpandable = false,
  classNames = {},
  placeholder,
  haveToCloseOutsideClick,
  minQueryLength = MIN_QUERY_LENGTH,
  'data-role': dataRole,
  disabled = false,
  usePopover = true
}) => {
  const {
    wrapperClass = '',
    expandedWrapperClass = '',
    resultsClass = ''
  } = classNames;
  const mainRef = useRef<HTMLDivElement | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [isOpen, setIsOpen] = useState(isAutofocus);
  const [isExpanded, setIsExpanded] = useState(!isExpandable);
  const className = `${wrapperClass} ${isExpanded ? expandedWrapperClass : ''}`;

  const handleChange = useCallback(
    (value: string) => {
      setQuery(value);
      setIsOpen(true);
      onInputChange(value);
    },
    [setQuery, setIsOpen, onInputChange]
  );

  const handleExpand = useCallback(
    (state: boolean) => {
      if (isExpandable) {
        setIsExpanded(state);
      }
    },
    [isExpandable, setIsExpanded]
  );

  const handleSelect = useCallback(
    (value: string) => {
      onSelect(value);
      setIsOpen(false);
      setIsActive(false);
    },
    [onSelect, setIsActive]
  );

  const shouldRenderPopoverContent =
    query.length >= minQueryLength && isValidElement(result);

  return (
    <Box
      data-role={dataRole}
      ref={mainRef}
      className={className}
      direction="column"
    >
      <Input
        value={query}
        onChange={handleChange}
        isAutofocus={isAutofocus}
        isExpanded={isExpanded}
        onExpand={handleExpand}
        setIsActive={setIsActive}
        placeholder={placeholder}
        disabled={disabled}
        data-role="search-input"
      />
      {usePopover && (
        <Popover
          isOpenExternal={isOpen}
          setIsOpenExternal={setIsOpen}
          triggerButtonRef={mainRef}
          haveToCloseOutsideClick={haveToCloseOutsideClick}
          trigger={<Box />}
          content={
            shouldRenderPopoverContent ? (
              cloneElement(
                result as ReactElement<{
                  isActive: boolean;
                  query: string;
                  onSelect: (value: string) => void;
                }>,
                {
                  isActive,
                  query,
                  onSelect: handleSelect
                }
              )
            ) : (
              <Box />
            )
          }
          classNames={{
            contentClass: `${styles.results} ${resultsClass}`
          }}
        />
      )}
    </Box>
  );
};
