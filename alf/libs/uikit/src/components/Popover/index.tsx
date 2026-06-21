import {
  cloneElement,
  ComponentType,
  FC,
  MouseEvent,
  ReactElement,
  ReactNode,
  RefObject,
  useCallback,
  useEffect,
  useRef,
  useState
} from 'react';
import ReactDOM from 'react-dom';
import clsx from 'clsx';
import { isNull, noop } from 'lodash-es';
import { useOnClickOutside } from '../../hooks/useOnClickOutside';

import styles from './index.module.css';

type Position = {
  top: number | null;
  left: number | null;
  width: number | null;
};

interface ClassNames {
  wrapperClass?: string;
  contentClass?: string;
  triggerClass?: string;
  automationTestsClassName?: string;
}

interface PopoverProps {
  Trigger?: ComponentType<{ isOpen: boolean; classNames: ClassNames }>;
  trigger?: ReactNode;
  Content?: ComponentType<{ onClose: () => void }> | null;
  content?: ReactElement;
  triggerButtonRef?: RefObject<HTMLElement | null>;
  setIsOpenExternal?: (isOpen: boolean) => void;
  isOpenExternal?: boolean;
  isExpandable?: boolean;
  classNames?: ClassNames;
  haveToCloseOutsideClick?: boolean;
  toggleCallback?: (isOpen: boolean, event: MouseEvent) => void;
  disabledToggleInWrapper?: boolean;
  'data-role'?: string;
  dataTestId?: string;
  renderContentInPortal?: boolean;
}

export const Popover: FC<PopoverProps> = ({
  Trigger,
  trigger,
  Content,
  content,
  triggerButtonRef,
  setIsOpenExternal,
  isOpenExternal,
  isExpandable = false,
  classNames = {},
  haveToCloseOutsideClick = true,
  toggleCallback = noop,
  disabledToggleInWrapper = false,
  'data-role': dataRole,
  dataTestId,
  renderContentInPortal
}) => {
  const triggerWrapperRef = useRef<HTMLDivElement | null>(null);
  const contentWrapperRef = useRef<HTMLDivElement | null>(null);
  const [isOpenLocally, setIsOpenLocally] = useState(false);

  const [position, setPosition] = useState<Position>({
    top: null,
    left: null,
    width: null
  });

  const {
    wrapperClass = '',
    contentClass = '',
    triggerClass = '',
    automationTestsClassName = ''
  } = classNames;

  const isOpen = isOpenExternal ?? isOpenLocally;
  const setIsOpen = setIsOpenExternal ?? setIsOpenLocally;

  const updatePosition = useCallback(() => {
    if (renderContentInPortal && triggerWrapperRef.current) {
      const rect = triggerWrapperRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY;
      const scrollLeft = window.scrollX;

      setPosition({
        top: rect.bottom + scrollTop,
        left: rect.left + scrollLeft,
        width: rect.width
      });
    }
  }, [renderContentInPortal]);

  const handleToggle = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      toggleCallback(!isOpen, e);
      setIsOpen(!isOpen);
      if (renderContentInPortal) {
        updatePosition();
      }
    },
    [toggleCallback, isOpen, setIsOpen, updatePosition, renderContentInPortal]
  );

  const handleClose = useCallback(() => {
    toggleCallback(false, {} as MouseEvent<HTMLDivElement>);
    setIsOpen(false);
  }, [setIsOpen, toggleCallback]);

  const triggerForOutsideRef = triggerButtonRef || triggerWrapperRef;

  useOnClickOutside(
    () => {
      if (haveToCloseOutsideClick) {
        setIsOpen(false);
      }
    },
    contentWrapperRef,
    triggerForOutsideRef
  );

  useEffect(() => {
    if (renderContentInPortal && isOpen) {
      updatePosition();
    }
  }, [renderContentInPortal, isOpen, updatePosition]);

  useEffect(() => {
    if (renderContentInPortal && isOpen) {
      const handleResize = () => updatePosition();
      const handleScroll = () => updatePosition();

      window.addEventListener('resize', handleResize);
      window.addEventListener('scroll', handleScroll, true);

      return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('scroll', handleScroll, true);
      };
    }

    return undefined;
  }, [renderContentInPortal, isOpen, updatePosition]);

  const contentElement = (
    <div
      data-role={dataRole && `popover-content-open-${dataRole}`}
      className={clsx([!isExpandable && styles.content, contentClass])}
      ref={contentWrapperRef}
      style={
        renderContentInPortal
          ? {
              top: `${position.top}px`,
              left: `${position.left}px`,
              width: `${position.width}px`,
              minWidth: 'fit-content'
            }
          : undefined
      }
    >
      {Content && <Content onClose={handleClose} />}
      {content &&
        cloneElement(
          content as ReactElement<{
            onClose: unknown;
          }>,
          { onClose: handleClose }
        )}
    </div>
  );

  return (
    <div className={clsx([styles.container, wrapperClass])}>
      <div
        className={triggerClass}
        onClick={disabledToggleInWrapper ? undefined : handleToggle}
        ref={triggerWrapperRef}
        data-testid={dataTestId}
      >
        {Trigger && (
          <Trigger isOpen={isOpen} classNames={{ automationTestsClassName }} />
        )}
        {trigger}
      </div>
      {isOpen &&
        (renderContentInPortal && !isNull(position.width)
          ? ReactDOM.createPortal(contentElement, document.body)
          : contentElement)}
    </div>
  );
};
