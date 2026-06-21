import { useRef, useState } from 'react';
import { useOnClickOutside } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';

export const useDropDown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const toggleRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { isDesktop } = useDeviceStore();

  const open = () => setIsOpen(true);

  const closeImmediate = () => {
    setIsOpen(false);
    setIsClosing(false);
  };

  const close = () => {
    if (isDesktop) {
      closeImmediate();
      return;
    }

    setIsClosing(true);
  };

  const toggle = () => {
    if (isOpen || isClosing) {
      close();
      return;
    }
    open();
  };

  useOnClickOutside(isDesktop ? close : null, dropdownRef, toggleRef);

  return {
    isOpen,
    isClosing,
    toggle,
    close,
    closeImmediate,
    toggleRef,
    dropdownRef
  };
};
