import { useEffect, useRef } from 'react';
import { Box } from '@alf/uikit';

// TODO: possible to take this component from navigation-menu lib when changes available in out branch
export const DropdownCollapsibleContainer = ({
  children,
  className,
  isOpen
}: {
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
}) => {
  const dropdownCollapsibleContainerRef = useRef<HTMLDivElement>(null);
  const dropdownItemsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const collapsibleContainerElement = dropdownCollapsibleContainerRef.current;
    const itemsContainerElement = dropdownItemsContainerRef.current;

    if (!itemsContainerElement || !collapsibleContainerElement) {
      return () => {};
    }

    const observer = new ResizeObserver(() => {
      if (!isOpen) {
        return;
      }

      collapsibleContainerElement.style.maxHeight = `${itemsContainerElement.scrollHeight}px`;
    });

    observer.observe(itemsContainerElement);

    return () => observer.disconnect();
  }, [isOpen]);

  useEffect(() => {
    const collapsibleContainerElement = dropdownCollapsibleContainerRef.current;
    const itemsContainerElement = dropdownItemsContainerRef.current;

    if (!itemsContainerElement || !collapsibleContainerElement) {
      return () => {};
    }

    const onTransitionEnd = () => {
      collapsibleContainerElement.removeEventListener(
        'transitionend',
        onTransitionEnd
      );
    };

    collapsibleContainerElement.addEventListener(
      'transitionend',
      onTransitionEnd
    );

    collapsibleContainerElement.style.maxHeight = isOpen
      ? `${itemsContainerElement.clientHeight}px`
      : '0px';
    collapsibleContainerElement.style.transition = 'max-height 0.4s ease';

    return () => {
      collapsibleContainerElement.removeEventListener(
        'transitionend',
        onTransitionEnd
      );
    };
  }, [isOpen]);

  return (
    <Box
      direction="column"
      className={className}
      ref={dropdownCollapsibleContainerRef}
      style={{ maxHeight: isOpen ? undefined : '0px' }}
    >
      <Box direction="column" ref={dropdownItemsContainerRef}>
        {children}
      </Box>
    </Box>
  );
};
