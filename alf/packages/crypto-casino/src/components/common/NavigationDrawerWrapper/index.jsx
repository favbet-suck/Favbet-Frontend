import { useRef } from 'react';
import clsx from 'clsx';
import { AText, NavigationDrawer, useOnClickOutside } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const NavigationDrawerWrapper = ({
  onToggle,
  children,
  title,
  isOpen,
  classNames = {}
}) => {
  const bodyRef = useRef(null);
  const containerRef = useRef(null);
  const { isDesktop } = useDeviceStore();

  const {
    wrapperClassName = '',
    bodyClassName = '',
    headerClassName,
    titleClassName
  } = classNames;

  useFixScroll(
    'navigationDrawerWrapper',
    bodyRef,
    Boolean(isOpen && isDesktop)
  );

  useOnClickOutside(() => {
    if (isDesktop) {
      onToggle();
    }
  }, containerRef);

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div className={styles.overlay} />
      <div ref={containerRef}>
        <NavigationDrawer
          ref={bodyRef}
          title={
            <AText
              breed="B"
              size="xl"
              color="txt_color_1"
              className={clsx(titleClassName)}
            >
              {title}
            </AText>
          }
          onClose={onToggle}
          classNames={{
            wrapper: clsx(styles.drawerWrapper, wrapperClassName),
            title: clsx(styles.drawerTitle, headerClassName),
            close: styles.close,
            body: clsx(styles.body, bodyClassName)
          }}
          body={children}
          icon={
            <Icon
              name="icons/general/action/close"
              size="l"
              color="txt_color_1"
            />
          }
        />
      </div>
    </>
  );
};

export default NavigationDrawerWrapper;
