import { useRef } from 'react';
import clsx from 'clsx';
import { AText, NavigationDrawer, useOnClickOutside } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const NavigationDrawerWrapper = ({
  onToggle,
  children = null,
  title,
  isOpen,
  classNames = {}
}) => {
  const bodyRef = useRef(null);
  const containerRef = useRef(null);
  const { isDesktop, isPWA } = useDeviceStore();

  const { wrapperClassName = '' } = classNames;

  useFixScroll(
    'navigationDrawerWrapper',
    bodyRef,
    Boolean(isOpen && (isDesktop || isPWA))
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
            <AText breed="B" size="xl" color="txt_color_1">
              {title}
            </AText>
          }
          onClose={onToggle}
          classNames={{
            wrapper: clsx(styles.drawerWrapper, wrapperClassName),
            title: styles.drawerTitle,
            close: styles.close,
            body: styles.body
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
